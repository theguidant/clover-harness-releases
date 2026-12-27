import * as z from "zod";
/** What a session was given at its start. `rules` is the fingerprint of the harness's rules then, when the project had them. */
declare const GivenStart: z.ZodObject<{
    rules: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
type GivenStart = z.infer<typeof GivenStart>;
/** What a session was given at its start, or nothing when it had none: it was open before the harness was set up. */
export declare function givenStart(projectDir: string, session: string): GivenStart | undefined;
/** Notes that a session was given its start, with the rules as they are now. */
export declare function noteGivenStart(projectDir: string, session: string, rules: string | undefined): void;
export {};
