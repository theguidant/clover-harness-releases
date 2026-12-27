import { z } from "zod";
import { TranscriptStep } from "../contracts/transcript-step.js";
import { Ending, StepMove, WaitsOn, WorkKind, WorkLine } from "../contracts/work-line.js";
/*
 * The shapes in which the monitor shows work. They import only zod and shapes of the contracts, so the dashboard can take
 * the types alone, as it does with the shapes in printed.ts.
 */
/** What was handled so far. No total when nobody knows how much there is. */
const Count = z.object({ done: z.number(), total: z.number().nullable(), unit: z.string().nullable() });
/** One step. Steps within a step follow it in the list, and their numbers say where they belong: 2.1 is within 2. */
const Step = z.object({
    number: z.string(),
    title: z.string(),
    state: z.enum(["pending", ...StepMove.options]),
    percent: z.number().nullable(),
    count: Count.nullable(),
});
/** What the lines of one piece of work come to. */
export const Work = z.object({
    id: z.string(),
    kind: WorkKind,
    title: z.string(),
    task: z.string().nullable(),
    state: z.enum(["running", "waiting", ...Ending.options]),
    /** How much of the steps or of the count is done, in whole percent, rounded down. Nothing when there is nothing to count. */
    percent: z.number().nullable(),
    steps: z.array(Step),
    count: Count.nullable(),
    waitsFor: z.object({ what: z.string(), on: WaitsOn }).nullable(),
    note: z.string().nullable(),
    /** True when the user marked it as over themselves. */
    byUser: z.boolean(),
    started: z.string(),
    ended: z.string().nullable(),
    /** When something last happened to it, as its lines tell. */
    lastLine: z.string(),
    output: z.string().nullable(),
    subAgent: z.string().nullable(),
    /** The system's number of the program that runs a check. */
    process: z.number().nullable(),
    /** The sub-agent that reported it. Nothing when it belongs to the main agent. */
    under: z.string().nullable(),
    /** True when it was started as work of its own, apart from the step that ran then. */
    apart: z.boolean(),
    /** The step it was at from each moment on, the innermost one. Nothing while it waited or was over. */
    ran: z.array(z.object({ from: z.string(), step: z.string().nullable() })),
});
/** One line of the task monitor: an agent's session, or a piece of work in it. */
export const Monitored = Work.omit({
    output: true,
    subAgent: true,
    process: true,
    under: true,
    apart: true,
    ran: true,
    lastLine: true,
}).extend({
    kind: z.enum(["agent", ...WorkKind.options]),
    /** Stalled: no sign of life. Quiet: named work without an update for long, while its chat went on. */
    state: z.enum([...Work.shape.state.options, "stalled", "quiet"]),
    /** The session it belongs to. Nothing for work reported outside any session, such as by a script. */
    session: z.string().nullable(),
    /** The line it hangs under: the work it is a part of, the sub-agent that reported it, or the agent's session. */
    parent: z.string().nullable(),
    /** The step of its parent that ran when it started. Only for a part of other work. */
    within: z.string().nullable(),
    /** True when somebody took it off the monitor after it was over. */
    dismissed: z.boolean(),
    /** The last sign that it is going on: something it reported, wrote or printed. */
    lastSign: z.string(),
    /** Worked out from the speed so far. Only for a command that counts. */
    secondsLeft: z.number().nullable(),
    /** The last line a running command printed. */
    printed: z.string().nullable(),
    /** For a chat or a sub-agent at work: the call it waits on right now, such as a test run, and since when. */
    doing: z.object({ what: z.string(), since: z.string() }).nullable(),
    /** For a chat: the program it runs in, such as Orca, when that can bring the chat to the front. */
    program: z.string().nullable(),
    /** For a side chat: the chat it was copied from. */
    sideOf: z.object({ session: z.string(), title: z.string() }).nullable(),
});
/** All there is to see of one line of the monitor, read when somebody opens it. */
export const WorkDetails = z.object({
    /** The command as it was run, or what the sub-agent was told to do. */
    asked: z.string().nullable(),
    /** The model a sub-agent was started on, as its start named it. */
    model: z.string().nullable(),
    /** The end of what a command printed, and the file with all of it. */
    output: z.object({ file: z.string(), end: z.string() }).nullable(),
    /** The latest messages, replies and tool calls of a chat or a sub-agent, oldest first. */
    steps: z.array(TranscriptStep),
    /** What happened to it and when, as the monitor wrote it down. */
    lines: z.array(WorkLine),
});
/** Whether notifications can be shown on this system, and whether the person wants them. */
export const NotificationSetting = z.object({ available: z.boolean(), on: z.boolean() });
