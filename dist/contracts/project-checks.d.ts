import * as z from "zod";
/** A project's own checks, as the project writes them in one file. */
export declare const ProjectChecks: z.ZodObject<{
    checks: z.ZodArray<z.ZodObject<{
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
        name: z.ZodString;
        reason: z.ZodString;
        files: z.ZodArray<z.ZodString>;
        example: z.ZodObject<{
            files: z.ZodRecord<z.ZodString, z.ZodString>;
            says: z.ZodString;
            linked: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        mutation: z.ZodOptional<z.ZodEnum<{
            stryker: "stryker";
        }>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type ProjectChecks = z.infer<typeof ProjectChecks>;
