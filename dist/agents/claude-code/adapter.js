import * as z from "zod";
import { fitTo } from "../../files/json.js";
import { placeInProject, placeInProjectToBe } from "../../files/inside.js";
import { EDIT_TOOLS, FORK_TYPE, HOOK_NAMES, ID, MESSAGE_TOOL, QUESTION_TOOL, SELF_SENT, SHELL_TOOL, SKILL_TOOL, START_TOOL, WATCH_TOOL } from "./native.js";
const StartMessage = z.object({ session_id: z.string().min(1) });
const PromptMessage = z.object({ session_id: z.string().min(1), prompt: z.string() });
const StopMessage = z.object({
    session_id: z.string().min(1),
    last_assistant_message: z.string(),
    stop_hook_active: z.boolean(),
});
const Retrying = z.object({ stop_hook_active: z.literal(true) });
const ToolMessage = z.object({
    session_id: z.string().min(1),
    tool_name: z.string().min(1),
    tool_input: z.unknown(),
    /** There only when a sub-agent makes the call. */
    agent_id: z.string().min(1).optional(),
});
/** Claude Code lets a start name no kind of sub-agent. */
const StartInput = z.object({ subagent_type: z.string().min(1).optional(), model: z.string().min(1).optional() });
const MessageInput = z.object({ to: z.string().min(1) });
const SkillInput = z.object({ skill: z.string().min(1) });
const ShellInput = z.object({ command: z.string().min(1), run_in_background: z.boolean().optional() });
const WatchInput = z.object({ command: z.string().min(1).optional() });
/** A notebook's edit names the file in a field of its own. */
const EditInput = z.union([z.object({ file_path: z.string().min(1) }), z.object({ notebook_path: z.string().min(1) })]);
/** The path an edit tool's call names, as the agent wrote it. */
function editedPath(input, doing) {
    const named = fitTo(input, EditInput, `${SOURCE}, ${doing}`);
    return "file_path" in named ? named.file_path : named.notebook_path;
}
/** A file by its place in the project, as a list: empty when there is no place. */
function listed(place) {
    return place === undefined ? [] : [place];
}
/** What the agent is about to do, in the harness's words. */
function actionOf(message, projectDir) {
    switch (message.tool_name) {
        case START_TOOL: {
            const input = fitTo(message.tool_input, StartInput, `${SOURCE}, starting a sub-agent`);
            const wholeConversation = input.subagent_type === FORK_TYPE;
            return input.model === undefined
                ? { kind: "start-sub-agent", wholeConversation }
                : { kind: "start-sub-agent", wholeConversation, model: input.model };
        }
        case MESSAGE_TOOL:
            return { kind: "message-sub-agent", subAgent: fitTo(message.tool_input, MessageInput, `${SOURCE}, messaging a sub-agent`).to };
        case QUESTION_TOOL:
            return { kind: "ask-user" };
        case SKILL_TOOL:
            return { kind: "load-skill", skill: fitTo(message.tool_input, SkillInput, `${SOURCE}, loading a skill`).skill };
        case SHELL_TOOL: {
            const { command, run_in_background: background = false } = fitTo(message.tool_input, ShellInput, `${SOURCE}, running a shell command`);
            return { kind: "run-command", command, background };
        }
        case WATCH_TOOL: {
            const { command } = fitTo(message.tool_input, WatchInput, `${SOURCE}, watching in the background`);
            return command === undefined ? { kind: "use-tool", tool: message.tool_name } : { kind: "run-command", command, background: true };
        }
        default:
            return EDIT_TOOLS.includes(message.tool_name)
                ? { kind: "change-file", files: listed(placeInProjectToBe(projectDir, editedPath(message.tool_input, "changing a file"))) }
                : { kind: "use-tool", tool: message.tool_name };
    }
}
/** The moments at which Claude Code takes text for the agent to read. */
const TAKES_TEXT = new Set(["session-start", "each-prompt", "before-action", "after-edit"]);
/** Claude Code drops added text beyond this many characters. */
const MAX_ADDED_TEXT = 10_000;
const SOURCE = "Claude Code's hook message";
const SILENT = { stdout: "", stderr: "", exitCode: 0 };
/** Claude Code stops what it was doing and shows the error text to the agent. */
const BLOCKING_ERROR = 2;
/** Claude Code carries on and shows the error text to the user only. */
const PASSING_ERROR = 1;
function say(value) {
    return { ...SILENT, stdout: JSON.stringify(value) };
}
export const adapter = {
    secondTry: (raw) => Retrying.safeParse(raw).success,
    toEvent(moment, raw, projectDir) {
        switch (moment) {
            case "session-start": {
                const message = fitTo(raw, StartMessage, SOURCE);
                return { moment, agent: ID, session: message.session_id, projectDir };
            }
            case "each-prompt": {
                const message = fitTo(raw, PromptMessage, SOURCE);
                return {
                    moment,
                    agent: ID,
                    session: message.session_id,
                    projectDir,
                    prompt: message.prompt,
                    sentByPerson: !SELF_SENT.some((mark) => message.prompt.trimStart().startsWith(mark)),
                };
            }
            case "before-action": {
                const message = fitTo(raw, ToolMessage, SOURCE);
                const event = { moment, agent: ID, session: message.session_id, projectDir, action: actionOf(message, projectDir) };
                return message.agent_id === undefined ? event : { ...event, bySubAgent: message.agent_id };
            }
            case "after-edit": {
                const message = fitTo(raw, ToolMessage, SOURCE);
                return { moment, agent: ID, session: message.session_id, projectDir, files: listed(placeInProject(projectDir, editedPath(message.tool_input, "after an edit"))) };
            }
            case "on-finish": {
                const message = fitTo(raw, StopMessage, SOURCE);
                return {
                    moment,
                    agent: ID,
                    session: message.session_id,
                    projectDir,
                    reply: message.last_assistant_message,
                    secondTry: message.stop_hook_active,
                    files: [],
                };
            }
            default:
                throw new Error(`Claude Code has no hook for "${moment}" in this harness.`);
        }
    },
    fromAnswer(moment, answer) {
        const forUser = answer.forUser === undefined ? {} : { systemMessage: answer.forUser };
        if (answer.kind === "allow") {
            return answer.forUser === undefined ? SILENT : say(forUser);
        }
        const hookEventName = TAKES_TEXT.has(moment) ? HOOK_NAMES.get(moment) : undefined;
        if (answer.kind === "add-text" && hookEventName !== undefined) {
            if (answer.text.length > MAX_ADDED_TEXT) {
                throw new Error(`Claude Code takes at most ${String(MAX_ADDED_TEXT)} characters of added text, and this is ${String(answer.text.length)}.`);
            }
            return say({ hookSpecificOutput: { hookEventName, additionalContext: answer.text }, ...forUser });
        }
        if (answer.kind === "block" && moment === "before-action") {
            return say({
                hookSpecificOutput: { hookEventName: HOOK_NAMES.get(moment), permissionDecision: "deny", permissionDecisionReason: answer.message },
                ...forUser,
            });
        }
        if (answer.kind === "block" && moment === "on-finish") {
            return say({ decision: "block", reason: answer.message, ...forUser });
        }
        throw new Error(`Claude Code cannot express "${answer.kind}" at "${moment}".`);
    },
    failure: (message, blocking) => ({
        stdout: "",
        stderr: message,
        exitCode: blocking ? BLOCKING_ERROR : PASSING_ERROR,
    }),
};
