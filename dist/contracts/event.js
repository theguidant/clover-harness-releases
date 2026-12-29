import * as z from "zod";
import { Moment } from "./moment.js";
const common = {
    agent: z.string().min(1),
    session: z.string().min(1),
    projectDir: z.string().min(1),
};
const StartEvent = z.strictObject({
    moment: z.literal(Moment.enum["session-start"]),
    ...common,
});
const PromptEvent = z.strictObject({
    moment: z.literal(Moment.enum["each-prompt"]),
    ...common,
    prompt: z.string(),
    sentByPerson: z.boolean(),
});
/** Files a check is to read, by their place in the project. */
const files = z.array(z.string().min(1));
/** The agent changed a file with an edit tool. A file it changed outside the project is not named. */
const EditEvent = z.strictObject({
    moment: z.literal(Moment.enum["after-edit"]),
    ...common,
    files,
});
/** An agent names no files when it finishes: git knows better which changed. The hook entry fills them in for each item that reads files. */
const FinishEvent = z.strictObject({
    moment: z.literal(Moment.enum["on-finish"]),
    ...common,
    reply: z.string(),
    secondTry: z.boolean(),
    files,
});
/** The agent whose command started git, with its session when the agent names one. */
const MadeBy = z.strictObject({ agent: z.string().min(1), session: z.string().min(1).optional() });
/**
 * A commit is started by git, not by an agent in a session. `madeBy` names the agent whose command started it, with
 * its session when the agent names one; nothing when no agent's mark was on it, as on a commit a person makes.
 * The files are those of the commit that fit the patterns of the item being run, by their place in the project.
 * None for an item that names no files. `index` is the index git named for the commit, when it named one.
 */
const CommitEvent = z.strictObject({
    moment: z.literal(Moment.enum["at-commit"]),
    projectDir: common.projectDir,
    files,
    index: z.string().min(1).optional(),
    madeBy: MadeBy.optional(),
});
/** The message of a commit about to be made, as git will keep it: without the lines git leaves out, which start with "#". */
const CommitMessageEvent = z.strictObject({
    moment: z.literal(Moment.enum["commit-message"]),
    projectDir: common.projectDir,
    message: z.string(),
});
/** Lines of a file, from the first to the last of each stretch. */
const Stretch = z.tuple([z.number().int().positive(), z.number().int().positive()]);
/**
 * A task is about to be marked Done. The files are those its commits changed that are still in the project. `work` is the
 * task: its number, its comments, and the lines of each file its commits wrote. It is left out when a check is only tried:
 * then every line counts. `madeBy` is as for a commit.
 */
const BeforeDoneEvent = z.strictObject({
    moment: z.literal(Moment.enum["before-done"]),
    projectDir: common.projectDir,
    files,
    work: z.strictObject({ task: z.string().min(1), comments: z.array(z.string()), lines: z.record(z.string(), z.array(Stretch)) }).optional(),
    madeBy: MadeBy.optional(),
});
/**
 * A push about to go out. A check there reads what it needs from the project itself. `to` is the address it goes to, left
 * out when a check is only tried. `madeBy` is as for a commit.
 */
const PushEvent = z.strictObject({
    moment: z.literal(Moment.enum["at-push"]),
    projectDir: common.projectDir,
    to: z.string().optional(),
    madeBy: MadeBy.optional(),
});
/**
 * What an agent is about to do, in the harness's own words. Each agent's adapter translates its own tool names into these.
 * A start with no model named takes the model of whoever starts it. A sub-agent handed the whole conversation is what some agents call a fork.
 * A skill is a set of instructions an agent loads when a job calls for it.
 * A change to a file is one made with a tool the agent has for that; a change a shell command makes is a command.
 */
const Action = z.discriminatedUnion("kind", [
    z.strictObject({
        kind: z.literal("start-sub-agent"),
        model: z.string().min(1).optional(),
        wholeConversation: z.boolean(),
    }),
    z.strictObject({
        kind: z.literal("use-tool"),
        tool: z.string().min(1),
    }),
    z.strictObject({
        kind: z.literal("message-sub-agent"),
        subAgent: z.string().min(1),
    }),
    /** A command the agent hands a shell, as it wrote it, and whether it runs in the background while the agent goes on. */
    z.strictObject({
        kind: z.literal("run-command"),
        command: z.string().min(1),
        background: z.boolean(),
    }),
    /** A question put to the user in a box of its own, which holds the agent until they answer. */
    z.strictObject({
        kind: z.literal("ask-user"),
    }),
    z.strictObject({
        kind: z.literal("load-skill"),
        skill: z.string().min(1),
    }),
    /** The files it changes, by their place in the project. A file outside the project is not named. */
    z.strictObject({
        kind: z.literal("change-file"),
        files,
    }),
]);
/** The kinds of action an agent can be about to take. */
export const ActionKind = z.enum(Action.options.map((option) => option.shape.kind.value));
const BeforeActionEvent = z.strictObject({
    moment: z.literal(Moment.enum["before-action"]),
    ...common,
    /** The sub-agent that is about to act. Left out when it is the main agent. */
    bySubAgent: z.string().min(1).optional(),
    action: Action,
});
/** What every check receives, whatever agent sent it or whether git did. One shape per moment. */
export const NeutralEvent = z.discriminatedUnion("moment", [
    StartEvent,
    PromptEvent,
    BeforeActionEvent,
    EditEvent,
    FinishEvent,
    CommitEvent,
    CommitMessageEvent,
    BeforeDoneEvent,
    PushEvent,
]);
const MOMENTS_WITH_FILES = new Set(NeutralEvent.options.filter((event) => "files" in event.shape).map((event) => event.shape.moment.value));
/** Whether the event of a moment names files for a check to read. */
export function handsFiles(moment) {
    return MOMENTS_WITH_FILES.has(moment);
}
const MOMENTS_AN_AGENT_SENDS = new Set(NeutralEvent.options.filter((event) => "agent" in event.shape).map((event) => event.shape.moment.value));
/** Whether the event of a moment comes from an agent in a session, and names both. A moment git starts names neither. */
export function sentByAgent(moment) {
    return MOMENTS_AN_AGENT_SENDS.has(moment);
}
