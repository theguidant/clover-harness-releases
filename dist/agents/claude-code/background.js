import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import * as z from "zod";
import { linesWith } from "../../files/lines-with.js";
import { wholeLines } from "../../files/whole-lines.js";
import { parsedLine } from "../../files/parsed-line.js";
import { SHELL_TOOL, START_TOOL } from "./native.js";
/** A call that can start something in the background: a sub-agent, or a shell command. */
const Call = z.looseObject({
    type: z.literal("tool_use"),
    id: z.string().min(1),
    name: z.enum([START_TOOL, SHELL_TOOL]),
    input: z.looseObject({
        description: z.string().min(1).optional(),
        command: z.string().min(1).optional(),
        run_in_background: z.boolean().optional(),
        prompt: z.string().min(1).optional(),
        model: z.string().min(1).optional(),
    }),
});
const Result = z.looseObject({
    type: z.literal("tool_result"),
    tool_use_id: z.string().min(1),
    is_error: z.boolean().optional(),
});
const Said = z.looseObject({
    type: z.enum(["assistant", "user"]),
    timestamp: z.string().min(1),
    isSidechain: z.literal(false).optional(),
    message: z.looseObject({ content: z.array(z.unknown()) }),
    toolUseResult: z.unknown().optional(),
});
/** What Claude Code notes beside a call's result: the sub-agent's id with how it stands, or where a background command writes. */
const StartedAgent = z.looseObject({
    agentId: z.string().min(1),
    status: z.string(),
});
const StartedCommand = z.looseObject({
    backgroundTaskId: z.string().min(1),
    backgroundOutputPath: z.string().min(1).optional(),
});
/**
 * The message by which Claude Code tells the agent that something in the background ended. It is written as a message put
 * in the queue, as one handed over while the agent works, or as a turn of its own, and often as more than one of these.
 */
const NOTIFICATION = "task-notification";
const Told = z.union([
    z
        .looseObject({
        type: z.literal("queue-operation"),
        operation: z.literal("enqueue"),
        timestamp: z.string().min(1),
        content: z.string(),
    })
        .transform(({ timestamp, content }) => ({ timestamp, content })),
    z
        .looseObject({
        type: z.literal("attachment"),
        timestamp: z.string().min(1),
        attachment: z.looseObject({
            type: z.literal("queued_command"),
            commandMode: z.literal(NOTIFICATION),
            prompt: z.string(),
        }),
    })
        .transform(({ timestamp, attachment }) => ({
        timestamp,
        content: attachment.prompt,
    })),
    z
        .looseObject({
        type: z.literal("user"),
        timestamp: z.string().min(1),
        origin: z.looseObject({ kind: z.literal(NOTIFICATION) }),
        message: z.looseObject({ content: z.string() }),
    })
        .transform(({ timestamp, message }) => ({
        timestamp,
        content: message.content,
    })),
]);
const CALL = /<tool-use-id>([^<]+)<\/tool-use-id>/;
const STATUS = /<status>([^<]+)<\/status>/;
const ENDINGS = new Map([
    ["completed", "done"],
    ["failed", "failed"],
    ["killed", "cancelled"],
    ["stopped", "cancelled"],
]);
/** Only lines with one of these can tell of background work, so the others, nearly all of a transcript, are not parsed. */
const MARKS = [`"name":"${START_TOOL}"`, '"run_in_background"', '"agentId"', '"backgroundTaskId"', `<${NOTIFICATION}>`, '"is_error":true'];
/** The title of a command that went to the background while it ran, until its call is looked up. */
const UNNAMED = "Background command";
function startOf(block, time) {
    const call = Call.safeParse(block);
    if (!call.success) {
        return [];
    }
    const { id, name, input } = call.data;
    const title = input.description ?? input.command;
    if (title === undefined || (name === SHELL_TOOL && input.run_in_background !== true)) {
        return [];
    }
    return [
        {
            what: "started",
            id,
            time,
            kind: name === START_TOOL ? "sub-agent" : "command",
            title,
        },
    ];
}
/** What a call's result tells: that it failed, which sub-agent it started and whether that is done, or where its command writes. */
function resultOf(block, time, beside) {
    const result = Result.safeParse(block);
    if (!result.success) {
        return [];
    }
    const id = result.data.tool_use_id;
    if (result.data.is_error === true) {
        return [{ what: "ended", id, time, as: "failed" }];
    }
    const agent = StartedAgent.safeParse(beside);
    if (agent.success) {
        const placed = {
            what: "placed",
            id,
            time,
            subAgent: agent.data.agentId,
        };
        return agent.data.status === "completed" ? [placed, { what: "ended", id, time, as: "done" }] : [placed];
    }
    const command = StartedCommand.safeParse(beside);
    if (command.success) {
        const { backgroundOutputPath: output } = command.data;
        return [
            { what: "started", id, time, kind: "command", title: UNNAMED },
            { what: "placed", id, time, ...(output === undefined ? {} : { output }) },
        ];
    }
    return [];
}
function endOf(content, time) {
    const id = CALL.exec(content)?.[1];
    const as = ENDINGS.get(STATUS.exec(content)?.[1] ?? "");
    return id === undefined || as === undefined ? [] : [{ what: "ended", id, time, as }];
}
function linesIn(text) {
    if (!MARKS.some((mark) => text.includes(mark))) {
        return [];
    }
    const entry = parsedLine(text);
    const told = Told.safeParse(entry);
    if (told.success) {
        return endOf(told.data.content, told.data.timestamp);
    }
    const said = Said.safeParse(entry);
    if (!said.success) {
        return [];
    }
    const { type, timestamp, message, toolUseResult } = said.data;
    return message.content.flatMap((block) => (type === "assistant" ? startOf(block, timestamp) : resultOf(block, timestamp, toolUseResult)));
}
/** Claude Code keeps a sub-agent's own transcript in a folder named after the session, beside the session's transcript. */
function subAgentFile(transcript, subAgent) {
    return join(dirname(transcript), basename(transcript, ".jsonl"), "subagents", `agent-${subAgent}.jsonl`);
}
/** The call with this id, and when it was made. */
function callWith(transcript, id) {
    for (const line of linesWith(transcript, `"id":"${id}"`)) {
        const said = Said.safeParse(parsedLine(line));
        const calls = said.success ? said.data.message.content.flatMap((block) => Call.safeParse(block).data ?? []) : [];
        const input = calls.find((call) => call.id === id)?.input;
        if (said.success && input !== undefined) {
            return { time: said.data.timestamp, input };
        }
    }
    return undefined;
}
/** The start of a command that went to the background while it ran, as its call tells it: its name, and when it began. */
function named(transcript, line) {
    const call = line.what === "started" && line.title === UNNAMED ? callWith(transcript, line.id) : undefined;
    return call === undefined || line.what !== "started" ? line : { ...line, time: call.time, title: call.input.description ?? call.input.command ?? line.title };
}
export const background = {
    since: (transcript, from) => {
        const { items, upTo } = wholeLines(transcript, from, linesIn);
        return { lines: items.map((line) => named(transcript, line)), upTo };
    },
    callOf: (transcript, id) => {
        const input = callWith(transcript, id)?.input;
        return input === undefined ? undefined : { asked: input.command ?? input.prompt ?? null, model: input.model ?? null };
    },
    subAgentFile,
    subAgentSaid: (transcript, subAgent, words) => {
        const file = subAgentFile(transcript, subAgent);
        return existsSync(file) && readFileSync(file, "utf8").includes(words);
    },
};
