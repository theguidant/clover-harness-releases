import { Lock } from "../contracts/lock.js";
import { Answers } from "../contracts/settings.js";
export declare const LOCK_PATH = ".harness/lock.json";
/** The lock when it can be trusted, or why it cannot. */
export interface LastLock {
    lock: Lock | undefined;
    problem: string | undefined;
}
/**
 * The lock for the parts that can go on without it: setup writes it again, the check command reports it.
 * When it cannot be trusted, they get one sentence that says so and why, in place of the lock:
 * it cannot be read, it is gone from a project that is set up, or the settings in it were changed by hand.
 */
export declare function lastLock(projectDir: string): LastLock;
/** The harness version a project is set up with. Nothing when it has no lock, or one that cannot be trusted. */
export declare function versionOf(projectDir: string): string | undefined;
/**
 * The lock for a part that cannot work without it: a hook, the check command.
 * It gets the lock, or the one sentence that says why there is none it can use.
 */
export declare function usableLock(projectDir: string): {
    lock: Lock;
} | {
    problem: string;
};
/** The lock for a command that only reports or follows setup: it stops with the sentence that says why there is none it can use. */
export declare function requireLock(projectDir: string): Lock;
/**
 * Every answer the project is set up with. A lock from before a question was added lacks its answer and gets the default,
 * the one setup gives it at its next run. So a newer harness never stops a project's hooks over a setting it added.
 */
export declare function answersIn(lock: Lock, defaults: Answers): Answers;
