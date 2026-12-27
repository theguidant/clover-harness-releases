import { z } from "zod";
import type { Lock } from "../contracts/lock.js";
import { Unusable } from "../errors.js";
import type { PlannedFile } from "../files/project-files.js";
/** What setup does to a file that is not as it must be. */
export declare const Change: z.ZodEnum<{
    created: "created";
    updated: "updated";
    repaired: "repaired";
    removed: "removed";
}>;
export type Change = z.infer<typeof Change>;
/** One file next to how it must be. No text is wanted when the file must not be there. */
export interface Step {
    path: string;
    wanted: string | undefined;
    change: Change | "none";
}
type LockedFile = Lock["files"][number];
export interface Comparison {
    steps: Step[];
    /** Whole files that are in the way and that setup did not write. Setup will not replace them. */
    foreign: string[];
    /** Why each shared file cannot be read whose text nothing can be worked into. Setup will not replace them either. */
    unreadable: string[];
    /** What the lock must list once every step is done: each file that then holds something of the harness's. */
    lockFiles: LockedFile[];
    /** Shared files an earlier setup wrote in and that nothing plans now. Their harness part cannot be taken out. */
    leftBehind: string[];
}
/** What setup and the check command say about a shared file nothing plans any more. */
export declare function leftBehindNote(path: string): string;
/** Why setup cannot use a file it must read. Setup cannot put this right, so the sentence says who can. */
export declare function unreadableNote(path: string, error: Unusable): string;
/** Why setup will not write a file. */
export declare function inTheWay(path: string): string;
/**
 * Sets the planned files next to the project and to what the last setup wrote.
 * Reads only; setup and the check command both start here.
 */
export declare function compare(projectDir: string, files: readonly PlannedFile[], previous: Lock | undefined): Comparison;
/**
 * A file that is always the harness's own and that the lock does not list: the settings and the lock itself.
 * When the text setup last wrote is known, a file that differs from it was changed by hand.
 */
export declare function compareOwn(projectDir: string, path: string, wanted: string, lastWritten: string | undefined): Step;
/** Does one step. Gives back what it did, or nothing when the file was already right. */
export declare function apply(projectDir: string, step: Step): {
    path: string;
    change: Change;
}[];
export {};
