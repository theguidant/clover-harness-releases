import { z } from "zod";
/**
 * What the task monitor writes down: one line for each thing that happened to a piece of work (decision-157).
 * Lines are only added, so a crash leaves everything up to it, and finished work can be read back.
 */
/**
 * `work` is what an agent reports with its steps. A sub-agent and a command are what an agent started in the background.
 * A `check` is a run of one of the harness's own checks, such as the tests at a commit.
 */
export declare const WorkKind: z.ZodEnum<{
    check: "check";
    work: "work";
    command: "command";
    "sub-agent": "sub-agent";
}>;
export type WorkKind = z.infer<typeof WorkKind>;
/** How a piece of work can end. */
export declare const Ending: z.ZodEnum<{
    done: "done";
    failed: "failed";
    cancelled: "cancelled";
}>;
export type Ending = z.infer<typeof Ending>;
/** What a step can be moved to. A step nobody touched yet is pending. */
export declare const StepMove: z.ZodEnum<{
    done: "done";
    failed: "failed";
    cancelled: "cancelled";
    running: "running";
}>;
export type StepMove = z.infer<typeof StepMove>;
/** Who a piece of work waits on: the user, or something outside such as a build server. */
export declare const WaitsOn: z.ZodEnum<{
    other: "other";
    user: "user";
}>;
/** Who marked work or a step: the agent at work on it, or the user, such as on the dashboard. */
export declare const MarkedBy: z.ZodEnum<{
    agent: "agent";
    user: "user";
}>;
export type MarkedBy = z.infer<typeof MarkedBy>;
/** A step's place: "2" is the second step, "2.1" the first step within it. */
export declare const StepNumber: z.ZodString;
export declare const WorkLine: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodEnum<{
        check: "check";
        work: "work";
        command: "command";
        "sub-agent": "sub-agent";
    }>;
    title: z.ZodString;
    task: z.ZodOptional<z.ZodString>;
    steps: z.ZodOptional<z.ZodArray<z.ZodString>>;
    apart: z.ZodOptional<z.ZodBoolean>;
    program: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"started">;
}, z.core.$strict>, z.ZodObject<{
    step: z.ZodString;
    title: z.ZodString;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"added">;
}, z.core.$strict>, z.ZodObject<{
    step: z.ZodString;
    to: z.ZodEnum<{
        done: "done";
        failed: "failed";
        cancelled: "cancelled";
        running: "running";
    }>;
    by: z.ZodOptional<z.ZodLiteral<"user">>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"moved">;
}, z.core.$strict>, z.ZodObject<{
    step: z.ZodOptional<z.ZodString>;
    done: z.ZodNumber;
    total: z.ZodOptional<z.ZodNumber>;
    unit: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"counted">;
}, z.core.$strict>, z.ZodObject<{
    for: z.ZodString;
    on: z.ZodEnum<{
        other: "other";
        user: "user";
    }>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"waited">;
}, z.core.$strict>, z.ZodObject<{
    output: z.ZodOptional<z.ZodString>;
    subAgent: z.ZodOptional<z.ZodString>;
    under: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"placed">;
}, z.core.$strict>, z.ZodObject<{
    as: z.ZodEnum<{
        done: "done";
        failed: "failed";
        cancelled: "cancelled";
    }>;
    note: z.ZodOptional<z.ZodString>;
    by: z.ZodOptional<z.ZodLiteral<"user">>;
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"ended">;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"dismissed">;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    time: z.ZodString;
    what: z.ZodLiteral<"restored">;
}, z.core.$strict>], "what">;
export type WorkLine = z.infer<typeof WorkLine>;
