import { z } from "zod";
import { type OperationContext } from "./context.js";
/** The task monitor: what every agent of the project, its sub-agents and its commands are doing (decision-157). */
export declare const progressOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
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
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    start: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        title: z.ZodString;
        task: z.ZodOptional<z.ZodString>;
        steps: z.ZodOptional<z.ZodArray<z.ZodString>>;
        apart: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        title: z.ZodString;
        within: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    step: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        step: z.ZodString;
        as: z.ZodDefault<z.ZodEnum<{
            done: "done";
            failed: "failed";
            cancelled: "cancelled";
            running: "running";
        }>>;
        by: z.ZodDefault<z.ZodEnum<{
            agent: "agent";
            user: "user";
        }>>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    count: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        done: z.ZodNumber;
        total: z.ZodOptional<z.ZodNumber>;
        unit: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    wait: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        what: z.ZodString;
        on: z.ZodDefault<z.ZodEnum<{
            other: "other";
            user: "user";
        }>>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    finish: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        as: z.ZodDefault<z.ZodEnum<{
            done: "done";
            failed: "failed";
            cancelled: "cancelled";
        }>>;
        note: z.ZodOptional<z.ZodString>;
        by: z.ZodDefault<z.ZodEnum<{
            agent: "agent";
            user: "user";
        }>>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    dismiss: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        ids: z.ZodArray<z.ZodString>;
        undo: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
/** The notifications of the task monitor. Whether they are on is the person's own setting, the same in every project. */
export declare const notificationOperations: {
    show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodObject<{
        available: z.ZodBoolean;
        on: z.ZodBoolean;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    set: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        on: z.ZodBoolean;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    test: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodString, Record<never, never>, Record<never, never>>;
    news: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        item: z.ZodString;
        title: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    send: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
