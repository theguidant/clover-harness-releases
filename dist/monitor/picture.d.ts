import type { WorkLine } from "../contracts/work-line.js";
import type { Count, Work } from "./shown.js";
/** A percentage as a screen shows it. Rounded down, so 100 means all of it. */
export declare function percentOf(share: number): number;
type Step = Work["steps"][number];
/**
 * How much of the work, or of one step of it, is done, from 0 to 1: the mean of the steps right within it and of the
 * work it holds, or else its own count. Nothing when there is nothing to count. A cancelled step counts for nothing on
 * either side.
 */
export declare function shareOfSteps(steps: readonly Pick<Step, "number" | "state" | "count">[], count: Count | null, held?: readonly {
    step: string;
    share: number;
}[], of?: Pick<Step, "number" | "state">): number | null;
/**
 * What a list of lines comes to: each piece of work once, in the order they started. A line for work that never started
 * is passed over, and so is a line that was written twice.
 */
export declare function pictureOf(lines: readonly WorkLine[]): Work[];
/** When each piece of work was last dismissed. Nothing for one that was brought back. */
export declare function dismissedAt(lines: readonly WorkLine[]): Map<string, number>;
export {};
