import type { TaskState } from "./work-state.js";
/**
 * Why a task may not be started or marked Done yet (TASK-135): an item of the spec, scratch or mockup it lists is covered
 * by no acceptance criterion and was not dropped with a reason. The comments the run adds count. Nothing when every item
 * is covered or dropped, and for a task that lists no items.
 */
export declare function uncoveredRefusal(task: Pick<TaskState, "id" | "comments" | "criteria">, comments: readonly string[], comment: (text: string) => string): string | undefined;
