import type { Condition } from "../conditions/condition.js";
import type { ToolSource } from "../tools/tool-source.js";
import type { CorrectionLine } from "../printed.js";
import type { WorkState } from "./work-state.js";
/**
 * The words that open a Corrections line on a check the user said was wrong, before the check's name (decision-121).
 * The rules tell the agent to write them so; the checks report counts each such line as a false alarm of that check.
 */
export declare const FALSE_ALARM_WORDS = "false alarm of the check";
/** The checks a text names as false alarms, once for each time it names one. */
export declare function checksCalledWrong(text: string): string[];
/** How many lines of the project's Corrections name each check as a false alarm, by the check's name. None when it has no Corrections. */
export declare function objectionsTo(workState: WorkState, projectDir: string): ReadonlyMap<string, number>;
/** The lines of the project's Corrections, in the order they were written. None when it has no Corrections. */
export declare function correctionLines(workState: WorkState, projectDir: string): CorrectionLine[];
/**
 * Adds a line to Corrections that names a check the user called wrong, with what they said, so the checks report counts
 * it as a false alarm of that check (decision-121). Only for a check of the project, and what was said in one line.
 * `reported` is for words that are an agent's own, which the user confirmed.
 */
export declare function noteFalseAlarm(workState: WorkState, program: string, projectDir: string, { check, said, day, checks, reported }: {
    check: string;
    said: string;
    day: string;
    checks: readonly string[];
    reported?: boolean;
}): string;
/**
 * That the project keeps a current document named Corrections in its work state, as one more thing setup keeps right and
 * the check command reports (decision-134). It is read from the project's files, so it can be asked before the tool is installed.
 */
export declare function correctionsKept(workState: WorkState, tools: ToolSource): Condition;
