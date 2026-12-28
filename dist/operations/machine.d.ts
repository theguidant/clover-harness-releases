import { z } from "zod";
/** The actions a session host can take on a running session. */
export declare const HOST_ACTIONS: ("send" | "interrupt" | "stop" | "show")[];
export declare const projectOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodArray<z.ZodObject<{
        dir: z.ZodString;
        name: z.ZodString;
        setUp: z.ZodString;
        present: z.ZodBoolean;
        version: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        folder: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    update: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    updateEvery: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodArray<z.ZodObject<{
        project: z.ZodString;
        outcome: z.ZodEnum<{
            failed: "failed";
            updated: "updated";
            skipped: "skipped";
        }>;
        text: z.ZodString;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
export declare const hostOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        actions: z.ZodArray<z.ZodEnum<{
            send: "send";
            interrupt: "interrupt";
            stop: "stop";
            show: "show";
        }>>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
export declare const sessionOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        session: z.ZodString;
        noted: z.ZodBoolean;
        agent: z.ZodString;
        firstSeen: z.ZodString;
        transcript: z.ZodBoolean;
        lastActive: z.ZodNullable<z.ZodString>;
        title: z.ZodNullable<z.ZodString>;
        resume: z.ZodNullable<z.ZodString>;
        host: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            actions: z.ZodArray<z.ZodEnum<{
                send: "send";
                interrupt: "interrupt";
                stop: "stop";
                show: "show";
            }>>;
            where: z.ZodNullable<z.ZodString>;
            opens: z.ZodEnum<{
                session: "session";
                workspace: "workspace";
            }>;
        }, z.core.$strip>>;
        signal: z.ZodEnum<{
            ended: "ended";
            blocked: "blocked";
            working: "working";
            waiting: "waiting";
            idle: "idle";
        }>;
        lastCheck: z.ZodNullable<z.ZodString>;
        earlier: z.ZodArray<z.ZodString>;
        copies: z.ZodBoolean;
        sideOf: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    transcript: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        session: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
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
    }, z.core.$strip>]>>, Record<never, never>, Record<never, never>>;
    act: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        session: z.ZodString;
        action: z.ZodEnum<{
            send: "send";
            interrupt: "interrupt";
            stop: "stop";
            show: "show";
        }>;
        text: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
export declare const releaseOperations: {
    newest: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodObject<{
        newest: z.ZodNullable<z.ZodString>;
        problem: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
};
