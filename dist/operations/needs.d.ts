import { z } from "zod";
declare const KINDS: readonly ["blocked", "work", "check", "question", "task-question", "user-task", "rule", "report"];
type Kind = (typeof KINDS)[number];
/** The operations that answer each kind, by group and name, such as "decisions.accept". None where nothing answers it but the agent going on. */
export declare const ANSWERED_BY: Readonly<Record<Kind, readonly string[]>>;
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
        answers: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
export {};
