import { z } from "zod";
export declare const needOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<import("./context.js").OperationContext & Record<never, never>, import("./context.js").OperationContext, import("./context.js").OperationContext>, import("@orpc/server").MergedCurrentContext<import("./context.js").OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            check: "check";
            rule: "rule";
            work: "work";
            report: "report";
            question: "question";
            blocked: "blocked";
            "task-question": "task-question";
            "user-task": "user-task";
            "checks-change": "checks-change";
        }>;
        id: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
        text: z.ZodNullable<z.ZodString>;
        session: z.ZodNullable<z.ZodString>;
        agent: z.ZodNullable<z.ZodString>;
        since: z.ZodNullable<z.ZodString>;
        answers: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            operation: z.ZodString;
            id: z.ZodString;
            text: z.ZodNullable<z.ZodString>;
            textNeeded: z.ZodBoolean;
            fixed: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
