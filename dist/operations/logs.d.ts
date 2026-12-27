import { z } from "zod";
/** The logs the project's applications write, where an agent looks first for a fault (decision-170). */
export declare const logOperations: {
    show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        files: z.ZodNumber;
        bytes: z.ZodNumber;
        oldest: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    clear: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
