import { existsSync } from "node:fs";
import * as z from "zod";
import { lastLines } from "../../files/file-part.js";
import { lineReader } from "../../files/whole-lines.js";
import { background } from "./background.js";
import { SELF_SENT } from "./native.js";
import { parsedLine } from "../../files/parsed-line.js";
/** Every Claude Code hook message names the session's transcript, a file of one JSON entry per line. */
const WithTranscript = z.object({ transcript_path: z.string().min(1) });
const TextBlock = z.looseObject({ type: z.string(), text: z.string().optional() });
const Block = TextBlock.extend({
    id: z.string().optional(),
    name: z.string().optional(),
    input: z.unknown().optional(),
    tool_use_id: z.string().optional(),
    is_error: z.boolean().optional(),
    content: z.union([z.string(), z.array(TextBlock)]).optional(),
});
const Entry = z.looseObject({
    type: z.string(),
    timestamp: z.string().optional(),
    isMeta: z.boolean().optional(),
    isSidechain: z.boolean().optional(),
    message: z.looseObject({ content: z.union([z.string(), z.array(Block)]) }).optional(),
});
/**
 * Text Claude Code puts in the person's turn that the person did not type: a loaded skill's body, the summary that
 * continues a conversation after it ran out of room, and what a slash command printed.
 */
const NOT_TYPED = [
    ...SELF_SENT,
    "Base directory for this skill:",
    "This session is being continued from a previous conversation",
    "<local-command-stdout>",
    "<local-command-caveat>",
];
/** A slash command the person typed, as Claude Code writes it: its name, then its arguments. */
const SLASH_COMMAND = /^<command-name>([^<]+)<\/command-name>[\s\S]*?(?:<command-args>([\s\S]*?)<\/command-args>)?\s*$/;
/** The person's words: a slash command as they typed it, any other text as it is. */
function typed(text) {
    const command = SLASH_COMMAND.exec(text);
    return command === null ? text : [command[1], command[2]?.trim()].filter((part) => part !== undefined && part !== "").join(" ");
}
/** The fields of a tool's input that say what it was called on, in the order they are looked for. */
const SUBJECT_FIELDS = ["command", "file_path", "notebook_path", "path", "pattern", "url", "query", "code", "skill", "description", "prompt"];
/** A tool from an MCP server is named mcp__<server>__<tool>; the tool's own name is the last part. */
const MCP_PREFIX = "mcp__";
const MCP_SEPARATOR = "__";
/** How Claude Code starts the result of a call that a hook refused. The hook's words come after it. */
const REFUSED = /^PreToolUse:\S+ hook error: /;
/** The text of some blocks, one under the other. */
function textOf(blocks) {
    return blocks
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join("\n")
        .trim();
}
/** The tool of a call, and what it was called on when its input names it, such as its command or its file. */
function calledOn(name, input) {
    const tool = name.startsWith(MCP_PREFIX) ? (name.split(MCP_SEPARATOR).at(-1) ?? name) : name;
    const fields = z.record(z.string(), z.unknown()).safeParse(input);
    const subject = fields.success ? SUBJECT_FIELDS.map((field) => fields.data[field]).find((value) => typeof value === "string" && value !== "") : undefined;
    return { tool, ...(typeof subject === "string" ? { subject } : {}) };
}
/** A tool call's step, with its refusal. */
function toolStep(time, name, input, refused) {
    return { time, kind: "tool", ...calledOn(name, input), ...(refused === undefined ? {} : { refused }) };
}
/** The refusal in a block that holds a call's result, when a hook refused the call. */
function refusalIn({ tool_use_id: call, is_error: failed, content = "" }, time) {
    const result = typeof content === "string" ? content : textOf(content);
    return call !== undefined && failed === true && REFUSED.test(result) ? [{ call, refusal: { time, said: result.replace(REFUSED, "") } }] : [];
}
/** What one line of the transcript holds. A line still being written or one of another shape holds nothing, and neither does a sub-agent's line in the session's own transcript. */
function writtenIn(line, ofSubAgent) {
    const entry = Entry.safeParse(parsedLine(line));
    if (!entry.success || entry.data.timestamp === undefined || entry.data.message === undefined || entry.data.isMeta === true || (entry.data.isSidechain === true) !== ofSubAgent) {
        return [];
    }
    const { type: by, timestamp: time } = entry.data;
    const { content } = entry.data.message;
    const blocks = typeof content === "string" ? [{ type: "text", text: content }] : content;
    return [{ by, time, blocks: blocks.map((block) => ({ ...block, content: undefined })), refused: blocks.flatMap((block) => refusalIn(block, time)) }];
}
function stepsOf({ by, time, blocks }, refusals) {
    if (by === "user") {
        const text = textOf(blocks);
        return text === "" || NOT_TYPED.some((mark) => text.startsWith(mark)) ? [] : [{ time, kind: "message", text: typed(text) }];
    }
    if (by === "assistant") {
        return blocks.flatMap((block) => {
            if (block.type === "text" && block.text !== undefined && block.text.trim() !== "") {
                return [{ time, kind: "reply", text: block.text.trim() }];
            }
            if (block.type === "tool_use" && block.name !== undefined) {
                return [toolStep(time, block.name, block.input, block.id === undefined ? undefined : refusals.get(block.id))];
            }
            return [];
        });
    }
    return [];
}
/** The steps in some entries of a transcript. Claude Code writes that a call was refused as its result, after the call. */
function stepsIn(written) {
    const refusals = new Map(written.flatMap(({ refused }) => refused.map(({ call, refusal }) => [call, refusal])));
    return written.flatMap((one) => stepsOf(one, refusals));
}
/** Reads a session's own conversation. Its transcript can be hundreds of megabytes, so each look reads only what is new. */
const conversationIn = lineReader((line) => writtenIn(line, false));
/** How much of a transcript's end is read for its latest steps. One step can hold a whole file, so it is a good deal. */
const LATEST_TAIL_BYTES = 4 * 1024 * 1024;
/**
 * How much of a transcript's end is read for its title. Claude Code writes the title again every few turns, so the
 * last one is near the end even in a transcript of hundreds of megabytes, which is too large to read on every look.
 */
const TITLE_TAIL_BYTES = 256 * 1024;
/** How much of a transcript's end is read for the call that is open. Nothing long is written after it while it runs. */
const DOING_TAIL_BYTES = 256 * 1024;
/** What a call does, in its agent's own words when it gave some. */
const Described = z.looseObject({ description: z.string().min(1) });
/** A call that hands over a whole program, whose text says less than the tool's name. */
const Program = z.looseObject({ code: z.string() });
/** The first call since the person's last message that has no result yet. An older one without a result was given up. */
function openCall(lines, ofSubAgent) {
    const written = lines.flatMap((line) => writtenIn(line, ofSubAgent));
    const told = written.findLastIndex(({ by, blocks }) => by === "user" && blocks.every(({ tool_use_id: call }) => call === undefined));
    const latest = written.slice(told + 1);
    const answered = new Set(latest.flatMap(({ blocks }) => blocks.flatMap(({ tool_use_id: call }) => call ?? [])));
    for (const { time, blocks } of latest) {
        const open = blocks.find(({ type, id }) => type === "tool_use" && id !== undefined && !answered.has(id));
        if (open?.name !== undefined) {
            const described = Described.safeParse(open.input);
            const { tool, subject } = calledOn(open.name, open.input);
            const named = subject === undefined || Program.safeParse(open.input).success ? tool : `${tool}: ${subject}`;
            return { what: described.success ? described.data.description : named, since: time };
        }
    }
    return undefined;
}
/** A title entry: `custom-title` from /rename, `ai-title` from Claude Code itself. */
const TitleEntry = z.union([
    z.looseObject({ type: z.literal("custom-title"), customTitle: z.string().min(1) }),
    z.looseObject({ type: z.literal("ai-title"), aiTitle: z.string().min(1) }),
]);
/** The session's title, as Claude Code's own session list shows it: the name from /rename first, else its own title. */
function titleOf(path) {
    const titles = lastLines(path, TITLE_TAIL_BYTES).flatMap((line) => {
        if (!line.includes('-title"')) {
            return [];
        }
        const entry = TitleEntry.safeParse(parsedLine(line));
        return entry.success ? [entry.data] : [];
    });
    const named = titles.findLast((entry) => entry.type === "custom-title");
    const given = named ?? titles.findLast((entry) => entry.type === "ai-title");
    return given === undefined ? undefined : given.type === "custom-title" ? given.customTitle : given.aiTitle;
}
/** A reply, with the model that wrote it. */
const Reply = z.looseObject({ type: z.literal("assistant"), message: z.looseObject({ model: z.string().min(1) }) });
/** Claude Code writes some replies itself, such as the one that says a limit was reached, and gives them this name as their model. */
const NO_MODEL = "<synthetic>";
function modelIn(path) {
    const replies = endOf(path, undefined, LATEST_TAIL_BYTES).toReversed();
    for (const line of replies) {
        const reply = Reply.safeParse(parsedLine(line));
        if (reply.success && reply.data.message.model !== NO_MODEL) {
            return reply.data.message.model;
        }
    }
    return undefined;
}
/** The last lines of a session's transcript, or of one of its sub-agents'. None when the file is not there. */
function endOf(path, subAgent, bytes) {
    const file = subAgent === undefined ? path : background.subAgentFile(path, subAgent);
    return existsSync(file) ? lastLines(file, bytes) : [];
}
export const transcripts = {
    pathIn: (raw) => {
        const named = WithTranscript.safeParse(raw);
        return named.success ? named.data.transcript_path : undefined;
    },
    read: (path) => stepsIn(conversationIn(path)),
    latest: (path, subAgent) => stepsIn(endOf(path, subAgent, LATEST_TAIL_BYTES).flatMap((line) => writtenIn(line, subAgent !== undefined))),
    doing: (path, subAgent) => openCall(endOf(path, subAgent, DOING_TAIL_BYTES), subAgent !== undefined),
    title: titleOf,
    model: modelIn,
    background,
};
