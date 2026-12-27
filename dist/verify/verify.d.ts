import type { Settings } from "../contracts/settings.js";
import type { Harness } from "../package.js";
import type { Wiring } from "../wiring.js";
/** What a look at the project finds: the settings it is set up with, or everything setup would change. */
export type Inspection = {
    right: true;
    settings: Settings;
} | {
    right: false;
    problems: string[];
};
/**
 * Looks at the project without changing it.
 * It takes the same steps setup would carry out, for the answers and the project's own checks in the lock,
 * so the two cannot disagree. A checks file that holds other checks than those is a problem of its own.
 */
export declare function inspect(projectDir: string, harness: Harness, wiring: Wiring): Inspection;
/**
 * What stands in the way of the checks at a commit, asked before the runner's program starts: the runner's own files
 * as the last setup wrote them, and what the runner needs to hold, such as no other file its program would also read.
 * The runner's program reads its files before any check runs, so one line in a file it should not read switches every
 * check off; this is why the harness asks first. The same steps as verify, for the runner's part only. Reads only.
 */
export declare function runnerProblems(projectDir: string, harness: Harness, wiring: Wiring): string[];
/** Everything in the project that setup would change. Empty when all is well. Reads only. */
export declare function verify(projectDir: string, harness: Harness, wiring: Wiring): string[];
