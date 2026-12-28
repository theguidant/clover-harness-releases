import { z } from "zod";
declare const KINDS: readonly ["blocked", "work", "check", "question", "task-question", "user-task", "rule", "report"];
type Kind = (typeof KINDS)[number];
/** How to call an operation that answers an item: one choice the user can make, such as yes to a question. */
declare const Answer: z.ZodObject<{
    operation: z.ZodString;
    id: z.ZodString;
    text: z.ZodNullable<z.ZodString>;
    textNeeded: z.ZodBoolean;
    fixed: z.ZodRecord<z.ZodString, z.ZodString>;
}, z.core.$strip>;
type Answer = z.infer<typeof Answer>;
/** How each kind is answered, one entry per choice. None where nothing answers it but the agent going on. The one table of it. */
export declare const ANSWERED_BY: Readonly<Record<Kind, readonly Answer[]>>;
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
        }>;
        id: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
        text: z.ZodNullable<z.ZodString>;
        session: z.ZodNullable<z.ZodString>;
        agent: z.ZodNullable<z.ZodString>;
        since: z.ZodNullable<z.ZodString>;
        answers: z.ZodArray<z.ZodObject<{
            operation: z.ZodString;
            id: z.ZodString;
            text: z.ZodNullable<z.ZodString>;
            textNeeded: z.ZodBoolean;
            fixed: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
export {};
