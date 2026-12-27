import { z } from "zod";
/** What was handled so far. No total when nobody knows how much there is. */
declare const Count: z.ZodObject<{
    done: z.ZodNumber;
    total: z.ZodNullable<z.ZodNumber>;
    unit: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type Count = z.infer<typeof Count>;
/** What the lines of one piece of work come to. */
export declare const Work: z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodEnum<{
        check: "check";
        work: "work";
        command: "command";
        "sub-agent": "sub-agent";
    }>;
    title: z.ZodString;
    task: z.ZodNullable<z.ZodString>;
    state: z.ZodEnum<{
        done: "done";
        failed: "failed";
        cancelled: "cancelled";
        running: "running";
        waiting: "waiting";
    }>;
    percent: z.ZodNullable<z.ZodNumber>;
    steps: z.ZodArray<z.ZodObject<{
        number: z.ZodString;
        title: z.ZodString;
        state: z.ZodEnum<{
            done: "done";
            failed: "failed";
            cancelled: "cancelled";
            running: "running";
            pending: "pending";
        }>;
        percent: z.ZodNullable<z.ZodNumber>;
        count: z.ZodNullable<z.ZodObject<{
            done: z.ZodNumber;
            total: z.ZodNullable<z.ZodNumber>;
            unit: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    count: z.ZodNullable<z.ZodObject<{
        done: z.ZodNumber;
        total: z.ZodNullable<z.ZodNumber>;
        unit: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    waitsFor: z.ZodNullable<z.ZodObject<{
        what: z.ZodString;
        on: z.ZodEnum<{
            other: "other";
            user: "user";
        }>;
    }, z.core.$strip>>;
    note: z.ZodNullable<z.ZodString>;
    byUser: z.ZodBoolean;
    started: z.ZodString;
    ended: z.ZodNullable<z.ZodString>;
    lastLine: z.ZodString;
    output: z.ZodNullable<z.ZodString>;
    subAgent: z.ZodNullable<z.ZodString>;
    process: z.ZodNullable<z.ZodNumber>;
    under: z.ZodNullable<z.ZodString>;
    apart: z.ZodBoolean;
    ran: z.ZodArray<z.ZodObject<{
        from: z.ZodString;
        step: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Work = z.infer<typeof Work>;
/** One line of the task monitor: an agent's session, or a piece of work in it. */
export declare const Monitored: z.ZodObject<{
    count: z.ZodNullable<z.ZodObject<{
        done: z.ZodNumber;
        total: z.ZodNullable<z.ZodNumber>;
        unit: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    id: z.ZodString;
    title: z.ZodString;
    task: z.ZodNullable<z.ZodString>;
    started: z.ZodString;
    steps: z.ZodArray<z.ZodObject<{
        number: z.ZodString;
        title: z.ZodString;
        state: z.ZodEnum<{
            done: "done";
            failed: "failed";
            cancelled: "cancelled";
            running: "running";
            pending: "pending";
        }>;
        percent: z.ZodNullable<z.ZodNumber>;
        count: z.ZodNullable<z.ZodObject<{
            done: z.ZodNumber;
            total: z.ZodNullable<z.ZodNumber>;
            unit: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    ended: z.ZodNullable<z.ZodString>;
    note: z.ZodNullable<z.ZodString>;
    waitsFor: z.ZodNullable<z.ZodObject<{
        what: z.ZodString;
        on: z.ZodEnum<{
            other: "other";
            user: "user";
        }>;
    }, z.core.$strip>>;
    percent: z.ZodNullable<z.ZodNumber>;
    byUser: z.ZodBoolean;
    kind: z.ZodEnum<{
        agent: "agent";
        check: "check";
        work: "work";
        command: "command";
        "sub-agent": "sub-agent";
    }>;
    state: z.ZodEnum<{
        done: "done";
        failed: "failed";
        cancelled: "cancelled";
        running: "running";
        waiting: "waiting";
        stalled: "stalled";
        quiet: "quiet";
    }>;
    session: z.ZodNullable<z.ZodString>;
    parent: z.ZodNullable<z.ZodString>;
    within: z.ZodNullable<z.ZodString>;
    dismissed: z.ZodBoolean;
    lastSign: z.ZodString;
    secondsLeft: z.ZodNullable<z.ZodNumber>;
    printed: z.ZodNullable<z.ZodString>;
    doing: z.ZodNullable<z.ZodObject<{
        what: z.ZodString;
        since: z.ZodString;
    }, z.core.$strip>>;
    program: z.ZodNullable<z.ZodString>;
    sideOf: z.ZodNullable<z.ZodObject<{
        session: z.ZodString;
        title: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Monitored = z.infer<typeof Monitored>;
/** All there is to see of one line of the monitor, read when somebody opens it. */
export declare const WorkDetails: z.ZodObject<{
    asked: z.ZodNullable<z.ZodString>;
    model: z.ZodNullable<z.ZodString>;
    output: z.ZodNullable<z.ZodObject<{
        file: z.ZodString;
        end: z.ZodString;
    }, z.core.$strip>>;
    steps: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        time: z.ZodString;
        kind: z.ZodEnum<{
            message: "message";
            reply: "reply";
        }>;
        text: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        time: z.ZodString;
        kind: z.ZodLiteral<"tool">;
        tool: z.ZodString;
        subject: z.ZodOptional<z.ZodString>;
        refused: z.ZodOptional<z.ZodObject<{
            time: z.ZodString;
            said: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    lines: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "what">>;
}, z.core.$strip>;
export type WorkDetails = z.infer<typeof WorkDetails>;
/** Whether notifications can be shown on this system, and whether the person wants them. */
export declare const NotificationSetting: z.ZodObject<{
    available: z.ZodBoolean;
    on: z.ZodBoolean;
}, z.core.$strip>;
export type NotificationSetting = z.infer<typeof NotificationSetting>;
export {};
