import type { CombinedItem } from "../contracts/catalog.js";
import { Moment } from "../contracts/moment.js";
import type { CheckStatus, ChecksRead, CorrectionLine } from "../printed.js";
import { type Proof } from "./examples.js";
/** Findings a check must have before its false alarms are counted against it (decision-121). */
export declare const COUNT_AFTER = 20;
/** Where a check stands, by its runs in the log and its last run on its faulty example (decision-123). */
type State = "fine" | "never fired" | `never fired, proven able to fire on ${string}` | "fails its own example" | `over its time limit at ${Moment}` | "below the bar";
/** What the log says of one item that is on. */
export interface CheckStanding {
    name: string;
    /** Undefined for an item that runs at every tool call: its runs are logged only when it fires, to keep the log small. */
    runs: number | undefined;
    findings: number;
    /** The times a rule added its text for the agent. A rule finds nothing, so what it adds is never a finding. Zero for a check. */
    notes: number;
    /**
     * Findings the agent got past by taking the way out, after three blocks or by giving its reason, and the lines of
     * Corrections that say the user called the check wrong (decision-121).
     */
    falseAlarms: number;
    /** The mean time of a logged run in milliseconds; undefined for an item with no run logged. */
    meanMs: number | undefined;
    /** What came of its last run on its faulty example. Undefined for a check never run on one, such as a project's own. */
    proof: Proof | undefined;
    status: CheckStatus;
    state: State;
    /** Where its latest runs take longer than they may, if anywhere. */
    slow: Slow | undefined;
}
/** A moment where a check takes longer than it may: its mean time there over its latest runs. */
export interface Slow {
    moment: Moment;
    meanMs: number;
}
/** What an agent is told of a check that takes longer than it may. */
export declare function slowTold(name: string, { moment, meanMs }: Slow): string;
/** The items whose latest runs take longer than they may, each with where and how long. */
export declare function slowItems(projectDir: string, items: readonly Item[]): ({
    name: string;
} & Slow)[];
type Item = Pick<CombinedItem, "name" | "moments">;
/** How many times the user called each check wrong, by the check's name: the lines of Corrections that say so. */
export type Objections = ReadonlyMap<string, number>;
/**
 * Where each item that is on in the project stands, in the order of the items, by the project's check log, its faulty
 * examples and the user's objections.
 */
export declare function checkStandings(projectDir: string, items: readonly Item[], objections: Objections): CheckStanding[];
/**
 * The report on the project's check log (decision-122): for each item that is on, its runs, findings, notes, false alarms with their
 * share, mean time per run and state. Columns are padded to their widest cell.
 */
export declare function checksReport(projectDir: string, objections: Objections): string[];
/**
 * Each item that is on, as `harness checks report --json` prints it: where it stands, what the catalog says of it, and
 * the Corrections lines that call it wrong; with the time each moment's checks may take together.
 */
export declare function checksRead(projectDir: string, objections: Objections, calledWrong: (name: string) => CorrectionLine[]): ChecksRead;
export {};
