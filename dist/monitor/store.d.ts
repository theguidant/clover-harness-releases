import { WorkLine } from "../contracts/work-line.js";
/** What the monitor holds of one session. Work reported outside any session, such as by a script, has none. */
export interface Kept {
    session: string | null;
    lines: WorkLine[];
    /** The place in the session's transcript from where to read on. */
    upTo: number;
}
/** What the monitor holds of one session: nothing yet when it has no file. */
export declare function keptOf(projectDir: string, session: string | null): Kept;
/** What the monitor holds of every session of the project. */
export declare function allKept(projectDir: string): Kept[];
/** Adds lines to a session's file, all at once, so another program that adds at the same moment does not get between them. */
export declare function keep(projectDir: string, session: string | null, lines: readonly WorkLine[], upTo?: number): void;
