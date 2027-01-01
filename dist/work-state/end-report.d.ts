import type { Commit, VersionControl } from "../version-control/version-control.js";
import type { TaskState } from "./work-state.js";
/** What the agent wrote in a final summary, without the harness's report below it. */
export declare function withoutEndReport(finalSummary: string): string;
/** How the agent gives its reason for changing a test that was there before the task: a line of a comment on the task. */
export declare const CHANGED_TEST_FORM = "Changed test <file>: <reason>";
/** How the agent names what proves an acceptance criterion, by its number in the task: a test, or another proof. */
export declare const PROOF_FORM = "Proof of criterion <number>: <test or other proof>";
/** How the agent says why a task is done with a criterion not met, by its number in the task. */
export declare const OPEN_CRITERION_FORM = "Open criterion <number>: <why it stays open>";
export declare const OPEN_CRITERION_LINE: RegExp;
/** The reason for each criterion that stays open, by its number, from the comments of a task. */
export declare function openCriterionReasons(comments: readonly string[]): Map<string, string>;
/** How the agent writes down what it assumed where the task does not say what the result should be (doc-69). */
export declare const ASSUMPTION_FORM = "Assumption: <what you assumed>";
export declare const ASSUMPTION_LINE: RegExp;
/** How the agent says why an item is left out of the task, by its number. */
export declare const DROPPED_ITEM_FORM = "Dropped item <number>: <why>";
export declare const DROPPED_ITEM_LINE: RegExp;
/** How a criterion names the items it covers, at its end: "(items 1, 3)", or "(item 2)". */
export declare const COVERS_FORM = "(items 1, 3)";
/** An item of a task's source, with the numbers of the criteria that cover it and why it was dropped, if it was. */
export interface SourceItem {
    number: string;
    text: string;
    criteria: number[];
    dropped: string | undefined;
}
/** The items listed on a task, in the order of their numbers. A newer line for the same number replaces an older one. */
export declare function sourceItems(task: Pick<TaskState, "comments" | "criteria">, comments?: readonly string[]): SourceItem[];
/** The comment that keeps a task's criteria as they were when it was started, one line each after a dash. */
export declare function startedWithText(criteria: readonly {
    text: string;
}[]): string;
/** How the agent gives the source of a fact or number a document states (doc-69). */
export declare const SOURCE_FORM = "Source of <fact>: <source>";
/** How the agent says why a fault the tests miss does not matter, by the place of the fault (decision-116). */
export declare const SURVIVOR_FORM = "Survivor <file>:<line>: <reason>";
/** The reason for each fault the tests miss, by its file and line, from the comments of a task. */
export declare function survivorReasons(comments: readonly string[]): Map<string, string>;
/** Whether a commit's message starts with the task's number, as every commit of a task does. */
export declare function isOf(task: Pick<TaskState, "id">, commit: Commit): boolean;
/**
 * The end report of a task that has just been marked Done (decision-101, decision-133). It is built from the harness's
 * own records: the task in the work state, the commits whose message starts with its number, and the check log.
 * `sessions` are the agent's sessions that worked on the task, each with the time from which its log lines count.
 * `testFiles` are the patterns of the files that hold tests, in every language the catalog knows.
 */
export declare function endReport(versionControl: VersionControl, projectDir: string, task: TaskState, sessions: ReadonlyMap<string, number>, testFiles: readonly string[]): string;
