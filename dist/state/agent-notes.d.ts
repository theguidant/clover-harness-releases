import type * as z from "zod";
/** Changes what is known of one agent, and gives it as it is then. */
type NoteAgent<T> = (projectDir: string, session: string, subAgent: string | undefined, change: (known: T) => T) => T;
/**
 * Notes of one kind, a file per agent in a folder of their own under the state folder: the session's main agent when no
 * sub-agent is named. Both names are the agent's to choose, so neither names the file as it is. An agent's first note is
 * also when the notes that are a week old go.
 */
export declare function agentNotes<T>(folder: string, schema: z.ZodType<T>, none: T): NoteAgent<T>;
export {};
