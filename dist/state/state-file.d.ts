import type * as z from "zod";
/** The folder under the harness's folder that holds what the harness keeps between two runs. */
export declare const STATE_DIR = "state";
/**
 * Removes everything in one folder of notes that has not changed for longer than notes are kept, but for the one named.
 * Another run may be doing the same at this moment, so an entry that is already gone is passed over.
 */
export declare function forgetIdle(dir: string, keep: string): void;
/**
 * What the harness noted for itself between two runs. Nothing when the file is not there or cannot be read:
 * such a note only saves work or counts tries, so without it a check runs again and a count starts again.
 */
export declare function readNote<T>(path: string, schema: z.ZodType<T>): T | undefined;
/**
 * A name for a file from an id that is the agent's to choose, such as a session's or a sub-agent's.
 * Such an id never names a file as it is, so none can reach another folder and none is refused for its shape.
 */
export declare function fileNameOf(id: string): string;
/** A place under the state folder of a project. Stops when the project folder is not there. */
export declare function stateFile(projectDir: string, ...parts: string[]): string;
/** The file that holds what the harness noted of one session. */
export declare function sessionFile(projectDir: string, folder: string, session: string): string;
