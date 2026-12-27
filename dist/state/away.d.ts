import * as z from "zod";
/** What an agent works on while the user is away, in the order the modes come (decision-162). */
export declare const AwayMode: z.ZodEnum<{
    tasks: "tasks";
    review: "review";
    test: "test";
    prepare: "prepare";
}>;
type AwayMode = z.infer<typeof AwayMode>;
/** The modes of an away mode that names none. */
export declare const USUAL_MODES: readonly AwayMode[];
/** What is known of a session whose user is away. */
declare const Away: z.ZodObject<{
    since: z.ZodISODateTime;
    until: z.ZodISODateTime;
    modes: z.ZodArray<z.ZodEnum<{
        tasks: "tasks";
        review: "review";
        test: "test";
        prepare: "prepare";
    }>>;
    words: z.ZodOptional<z.ZodString>;
    push: z.ZodBoolean;
    held: z.ZodArray<z.ZodObject<{
        task: z.ZodString;
        why: z.ZodString;
    }, z.core.$strict>>;
    came: z.ZodArray<z.ZodObject<{
        mode: z.ZodEnum<{
            tasks: "tasks";
            review: "review";
            test: "test";
            prepare: "prepare";
        }>;
        what: z.ZodString;
    }, z.core.$strict>>;
    idle: z.ZodNumber;
    waits: z.ZodOptional<z.ZodString>;
    timeTold: z.ZodBoolean;
    heldAwakeBy: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type Away = z.infer<typeof Away>;
/** What is known of a session whose user is away. Nothing when they are not. */
export declare function readAway(projectDir: string, session: string): Away | undefined;
export declare function noteAway(projectDir: string, session: string, away: Away): void;
export declare function forgetAway(projectDir: string, session: string): void;
export {};
