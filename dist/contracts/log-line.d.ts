import * as z from "zod";
/** One line of the check log. It never holds prompt or reply text, except the few words of a reply that a check quotes in what it said. */
export declare const LogLine: z.ZodDiscriminatedUnion<[z.ZodObject<{
    moment: z.ZodEnum<{
        "session-start": "session-start";
        "each-prompt": "each-prompt";
        "before-action": "before-action";
        "after-edit": "after-edit";
        "on-finish": "on-finish";
        "at-commit": "at-commit";
        "commit-message": "commit-message";
        "before-done": "before-done";
        "at-push": "at-push";
        "on-build-server": "on-build-server";
    }>;
    session: z.ZodOptional<z.ZodString>;
    task: z.ZodOptional<z.ZodString>;
    check: z.ZodString;
    fired: z.ZodBoolean;
    blocked: z.ZodBoolean;
    answer: z.ZodOptional<z.ZodEnum<{
        block: "block";
        "add-text": "add-text";
    }>>;
    said: z.ZodOptional<z.ZodString>;
    letGo: z.ZodOptional<z.ZodEnum<{
        "after-three-blocks": "after-three-blocks";
        "reason-given": "reason-given";
        "setup-mode": "setup-mode";
    }>>;
    durationMs: z.ZodNumber;
    rules: z.ZodArray<z.ZodString>;
    facts: z.ZodRecord<z.ZodString, z.ZodNumber>;
    time: z.ZodString;
    agent: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"check">;
}, z.core.$strict>, z.ZodObject<{
    moment: z.ZodString;
    error: z.ZodString;
    time: z.ZodString;
    agent: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"failure">;
}, z.core.$strict>], "type">;
export type LogLine = z.infer<typeof LogLine>;
