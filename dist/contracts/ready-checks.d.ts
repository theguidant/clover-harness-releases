import * as z from "zod";
/** How a part of a project shows that it uses a tool. */
declare const Found: z.ZodUnion<readonly [z.ZodObject<{
    package: z.ZodString;
    file: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    files: z.ZodArray<z.ZodString>;
    holding: z.ZodOptional<z.ZodString>;
}, z.core.$strict>]>;
export type Found = z.infer<typeof Found>;
/**
 * A check for a tool many projects use, ready to be written into a project's own checks file (decision-94). In its
 * example, `{source}` stands for the folder of the code and `{tests}` for a folder that holds tests.
 */
export declare const ReadyCheck: z.ZodObject<{
    example: z.ZodObject<{
        files: z.ZodRecord<z.ZodString, z.ZodString>;
        says: z.ZodString;
    }, z.core.$strict>;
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
    timeLimitSeconds: z.ZodNumber;
    name: z.ZodString;
    tool: z.ZodString;
    found: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        package: z.ZodString;
        file: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        files: z.ZodArray<z.ZodString>;
        holding: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    unless: z.ZodOptional<z.ZodString>;
    insteadOf: z.ZodOptional<z.ZodString>;
    earlier: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodString>>>;
    reason: z.ZodString;
    files: z.ZodArray<z.ZodString>;
    mutation: z.ZodOptional<z.ZodEnum<{
        stryker: "stryker";
    }>>;
}, z.core.$strict>;
export type ReadyCheck = z.infer<typeof ReadyCheck>;
/** The ready-made checks of the catalog, in the order a checks file lists them. */
export declare const ReadyChecks: z.ZodObject<{
    checks: z.ZodArray<z.ZodObject<{
        example: z.ZodObject<{
            files: z.ZodRecord<z.ZodString, z.ZodString>;
            says: z.ZodString;
        }, z.core.$strict>;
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
        timeLimitSeconds: z.ZodNumber;
        name: z.ZodString;
        tool: z.ZodString;
        found: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            package: z.ZodString;
            file: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            files: z.ZodArray<z.ZodString>;
            holding: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        unless: z.ZodOptional<z.ZodString>;
        insteadOf: z.ZodOptional<z.ZodString>;
        earlier: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodString>>>;
        reason: z.ZodString;
        files: z.ZodArray<z.ZodString>;
        mutation: z.ZodOptional<z.ZodEnum<{
            stryker: "stryker";
        }>>;
    }, z.core.$strict>>;
    testRules: z.ZodArray<z.ZodObject<{
        languages: z.ZodArray<z.ZodString>;
        rules: z.ZodString;
        gaps: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type ReadyChecks = z.infer<typeof ReadyChecks>;
export {};
