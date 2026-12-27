import { type CheckContext, type RunContext } from "../checks/check.js";
import type { Answer, CheckResult } from "../contracts/answer.js";
import { type CombinedItem } from "../contracts/catalog.js";
import type { NeutralEvent } from "../contracts/event.js";
import type { LogLine } from "../contracts/log-line.js";
import type { Lock } from "../contracts/lock.js";
/** The log line of one run of a check. */
type CheckLine = Extract<LogLine, {
    type: "check";
}>;
/** One run of an item's check: the event it ran on, what came of it and how long it took. */
export interface ItemRun {
    item: CombinedItem;
    event: NeutralEvent;
    result: CheckResult;
    /** What the check would have refused with, had the project not been in its setup mode. */
    letThrough?: string;
    durationMs: number;
}
/** What a check is handed when it runs in a project: the context, and every answer the project's lock is set up with. */
export declare function runContext(context: CheckContext, lock: Lock): RunContext;
/** Runs one item's check on an event, or takes over that it passed before on the same project. For a caller that knows only later whether a block counts, and logs the run then. */
export declare function runUnlogged(item: CombinedItem, event: NeutralEvent, context: RunContext): ItemRun;
/** Logs a run, where the moment's runs are logged. */
export declare function logRun({ item, event, result, letThrough, durationMs }: ItemRun, outcome: Pick<CheckLine, "blocked" | "letGo">): void;
/**
 * Runs one item's check on an event, logs the run and gives the check's answer.
 * `retrying` is true when the agent is already trying again after a block, so a block no longer counts as one.
 */
export declare function runLogged(item: CombinedItem, event: NeutralEvent, context: RunContext, retrying: boolean): Answer;
/** Logs that an item's check was stopped before it could run, because what it was to read could not be read. */
export declare function logRefusal(item: CombinedItem, event: NeutralEvent, facts: CheckResult["facts"]): void;
/**
 * Logs that no check could give an answer. Never throws: what went wrong while logging
 * comes back as sentences, because whoever hears about the failure must hear that too.
 */
export declare function logFailure(projectDir: string, moment: string, error: unknown, agent: string | undefined): string[];
export {};
