import { z } from "zod";
import { type OperationContext } from "./context.js";
/** Side chats: a copy of a chat to ask and plan in while its agent works on (decision-169). */
export declare const sideOperations: {
    show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        session: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    sync: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    hand: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        what: z.ZodArray<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    build: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        task: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    end: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
