import type { RunContext } from "../checks/check.js";
import type { Answer } from "../contracts/answer.js";
import type { CombinedItem } from "../contracts/catalog.js";
import type { NeutralEvent } from "../contracts/event.js";
type EditEvent = Extract<NeutralEvent, {
    moment: "after-edit";
}>;
type FinishEvent = Extract<NeutralEvent, {
    moment: "on-finish";
}>;
/** Does something for each item, so that one that breaks does not take the others along. Gives what came of those that did not break. */
export type Guarded = <T>(items: readonly CombinedItem[], work: (item: CombinedItem) => T | undefined) => T[];
/** A text that differs whenever what an item's check judges files by does: the harness, the project's settings, the item, anything in the catalog, such as a rule or a tool's version. */
export declare function basisOf(item: CombinedItem, projectDir: string, { harness, wiring, settings }: RunContext): string;
/** Checks the edited file, and tells the agent at once. */
export declare function checkEdit(items: readonly CombinedItem[], event: EditEvent, context: RunContext, guard: Guarded): Answer[];
/**
 * Checks every changed file when the agent finishes. A check that fails blocks the finish, up to three times in a row (decision-61).
 * Then, or when the agent gave its reason, the agent may stop: the user is told, and those files block no more until one changes.
 */
export declare function checkFinish(items: readonly CombinedItem[], event: FinishEvent, context: RunContext, guard: Guarded): Answer[];
export {};
