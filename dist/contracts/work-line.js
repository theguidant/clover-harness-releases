import { z } from "zod";
/**
 * What the task monitor writes down: one line for each thing that happened to a piece of work (decision-157).
 * Lines are only added, so a crash leaves everything up to it, and finished work can be read back.
 */
/**
 * `work` is what an agent reports with its steps. A sub-agent and a command are what an agent started in the background.
 * A `check` is a run of one of the harness's own checks, such as the tests at a commit.
 */
export const WorkKind = z.enum(["work", "sub-agent", "command", "check"]);
/** How a piece of work can end. */
export const Ending = z.enum(["done", "failed", "cancelled"]);
/** What a step can be moved to. A step nobody touched yet is pending. */
export const StepMove = z.enum(["running", ...Ending.options]);
/** Who a piece of work waits on: the user, or something outside such as a build server. */
export const WaitsOn = z.enum(["user", "other"]);
/** Who marked work or a step: the agent at work on it, or the user, such as on the dashboard. */
export const MarkedBy = z.enum(["agent", "user"]);
/** A step's place: "2" is the second step, "2.1" the first step within it. */
export const StepNumber = z.string().regex(/^[1-9]\d*(\.[1-9]\d*)*$/, "A step is named by its number, such as 2 or 2.1.");
const common = { id: z.string().min(1), time: z.string().min(1) };
const amount = z.number().nonnegative();
/** Only there when the user marked it. */
const byUser = z.literal("user").optional();
export const WorkLine = z.discriminatedUnion("what", [
    z.strictObject({
        what: z.literal("started"),
        ...common,
        kind: WorkKind,
        title: z.string().min(1),
        /** The task in the backlog it belongs to. */
        task: z.string().min(1).optional(),
        steps: z.array(z.string().min(1)).optional(),
        /** True for work that is no part of the step that ran when it started. */
        apart: z.boolean().optional(),
        /** For a check: the number the system gave the program that runs it. */
        program: z.number().int().positive().optional(),
    }),
    z.strictObject({ what: z.literal("added"), ...common, step: StepNumber, title: z.string().min(1) }),
    z.strictObject({ what: z.literal("moved"), ...common, step: StepNumber, to: StepMove, by: byUser }),
    z.strictObject({
        what: z.literal("counted"),
        ...common,
        step: StepNumber.optional(),
        done: amount,
        total: amount.optional(),
        unit: z.string().min(1).optional(),
    }),
    z.strictObject({ what: z.literal("waited"), ...common, for: z.string().min(1), on: WaitsOn }),
    /** The file a command writes to, the sub-agent's own id, or the work it is a part of. */
    z.strictObject({
        what: z.literal("placed"),
        ...common,
        output: z.string().min(1).optional(),
        subAgent: z.string().min(1).optional(),
        under: z.string().min(1).optional(),
    }),
    z.strictObject({ what: z.literal("ended"), ...common, as: Ending, note: z.string().min(1).optional(), by: byUser }),
    /** Somebody took it off the monitor once it was over, or brought it back. For a chat the id is its session. */
    z.strictObject({ what: z.literal("dismissed"), ...common }),
    z.strictObject({ what: z.literal("restored"), ...common }),
]);
