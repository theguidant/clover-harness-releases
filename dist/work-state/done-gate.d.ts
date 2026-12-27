import type { VersionControl } from "../version-control/version-control.js";
import type { Closing, ClosingOptions, ClosingParts, TaskState } from "./work-state.js";
/**
 * Why a task may not be marked Done yet (decision-78): it has no final summary, nothing points to its result, it is a
 * research or investigation task with no linked record, or a criterion is neither ticked nor explained. What the run gives
 * counts. Nothing when it may be marked Done.
 * A task of the user needs none of these, only the user's word, which its own command keeps (decision-168).
 * Decision-77's list of current documents of the task's area is not asked: a document of the work state carries no area.
 */
export declare function closingRefusal(versionControl: VersionControl, projectDir: string, task: TaskState & {
    has: ClosingParts;
}, closing: Closing, options: ClosingOptions): string | undefined;
