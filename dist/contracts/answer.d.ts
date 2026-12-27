import * as z from "zod";
/** What a check answers: let it through, stop it with a message, or add text for the agent. */
export declare const Answer: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"allow">;
    forUser: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"block">;
    message: z.ZodString;
    forUser: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"add-text">;
    text: z.ZodString;
    forUser: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "kind">;
export type Answer = z.infer<typeof Answer>;
/** An answer, the rules inside the check that fired, and numbers worth logging. */
export declare const CheckResult: z.ZodObject<{
    answer: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"allow">;
        forUser: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"block">;
        message: z.ZodString;
        forUser: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"add-text">;
        text: z.ZodString;
        forUser: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>], "kind">;
    rules: z.ZodArray<z.ZodString>;
    facts: z.ZodRecord<z.ZodString, z.ZodNumber>;
}, z.core.$strict>;
/** The rules that fired and the numbers, as a check gives them and as the log keeps them. */
export declare const FiredRules: z.ZodArray<z.ZodString>, Facts: z.ZodRecord<z.ZodString, z.ZodNumber>;
export type CheckResult = z.infer<typeof CheckResult>;
