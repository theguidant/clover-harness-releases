/** An agent's try to finish. */
interface Finish {
    projectDir: string;
    session: string;
    /** True for the first try after a prompt, false for one after a block. */
    firstTry: boolean;
}
/** True when a check failed at the session's last finish. */
export declare function wasBlocked(projectDir: string, session: string): boolean;
/** Starts every count of a session anew. */
export declare function forgetBlocks(projectDir: string, session: string): void;
/**
 * Counts a finish against each check that failed at it, by the names of their items, and gives those that blocked often enough
 * and now let the agent go. Called once at every finish. A check that passed, or a new prompt, starts the count anew.
 * What counts is which check fails, not its words: the words hold line numbers, which move with every correction.
 */
export declare function letGoAt({ projectDir, session, firstTry }: Finish, failed: readonly string[]): string[];
export {};
