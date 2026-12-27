import { z } from "zod";
/** The away mode: an agent works alone while its user is away (decision-162). */
export declare const awayOperations: {
    show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    start: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        modes: z.ZodDefault<z.ZodArray<z.ZodEnum<{
            tasks: "tasks";
            review: "review";
            test: "test";
            prepare: "prepare";
        }>>>;
        hours: z.ZodDefault<z.ZodNumber>;
        words: z.ZodOptional<z.ZodString>;
        push: z.ZodDefault<z.ZodBoolean>;
        safe: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    hold: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        task: z.ZodString;
        why: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    next: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        what: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    wait: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        what: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    end: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
