import type { Ending } from "../contracts/work-line.js";
/** A run of one of the harness's own checks while it is under way. */
export interface CheckRun {
    /** Notes how much of its work is handled, for a check that knows it. */
    count: (done: number, total: number, unit: string) => void;
    end: (as: Ending, note?: string) => void;
}
/**
 * Puts a run of a check on the task monitor, under the session it was started in when that is known. It runs in this
 * program, so when this program is gone without a word, so is the run.
 */
export declare function startCheckRun(projectDir: string, session: string | null, title: string): CheckRun;
