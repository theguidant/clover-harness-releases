import * as z from "zod";
/** The name of the check that runs a command on files. */
export declare const COMMAND_CHECK = "command-on-files";
/** A command as its words: the program, then each of its own arguments. No shell reads it. */
export declare const Words: z.ZodArray<z.ZodString>;
/** What an item hands the check that runs a command on files. */
export declare const CommandOptions: z.ZodObject<{
    commands: z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodArray<z.ZodString>>;
    fileNames: z.ZodBoolean;
    folder: z.ZodOptional<z.ZodString>;
    timeLimitSeconds: z.ZodNumber;
}, z.core.$strict>;
export type CommandOptions = z.infer<typeof CommandOptions>;
/** The name of the check that tests the tests: it plants faults in the code and looks whether a test finds each. */
export declare const MUTATION_CHECK = "mutation-tests";
/** The tools the harness knows how to hand lines to and read the outcome of. */
export declare const MutationTool: z.ZodEnum<{
    stryker: "stryker";
}>;
export type MutationTool = z.infer<typeof MutationTool>;
/** What an item hands the check that tests the tests: a command, and the tool it starts. */
export declare const MutationOptions: z.ZodObject<{
    commands: z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodArray<z.ZodString>>;
    fileNames: z.ZodBoolean;
    folder: z.ZodOptional<z.ZodString>;
    timeLimitSeconds: z.ZodNumber;
    mutation: z.ZodEnum<{
        stryker: "stryker";
    }>;
}, z.core.$strict>;
/** The rule a check fires that let a task through because its command took longer than its time limit. */
export declare const TOO_LONG = "too-long";
