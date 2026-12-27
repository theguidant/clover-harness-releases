import * as z from "zod";
/**
 * What the harness notes of a session the first time one of its hooks runs: where the agent keeps its own transcript,
 * and the host the session runs in, so a screen can show what was said and act on the session. Never the text itself.
 */
export declare const SessionRecord: z.ZodObject<{
    session: z.ZodString;
    agent: z.ZodString;
    firstSeen: z.ZodString;
    transcript: z.ZodOptional<z.ZodString>;
    sideOf: z.ZodOptional<z.ZodString>;
    host: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        address: z.ZodRecord<z.ZodString, z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type SessionRecord = z.infer<typeof SessionRecord>;
/** Notes a session once. A session already noted is left as it is, so this costs one look for a file on every later hook. */
export declare function rememberSession(projectDir: string, record: SessionRecord): void;
/** Every session noted in the project and not yet forgotten, newest first. */
export declare function knownSessions(projectDir: string): SessionRecord[];
/** One noted session, or a plain refusal naming it. */
export declare function sessionRecord(projectDir: string, session: string): SessionRecord;
