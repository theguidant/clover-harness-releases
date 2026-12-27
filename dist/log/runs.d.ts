import type { Run, Signal } from "../printed.js";
import { type CheckLine } from "./log.js";
/** Every line of the project's check log, oldest first, each with what came of it. */
export declare function runsIn(projectDir: string): Run[];
/** Whether a session's agent finished its turn and has not carried on since, from its last check run and its last writing to its transcript. */
export declare function turnIsOver(last: CheckLine, activeAt: number): boolean;
/**
 * Whether a session's agent is working, waiting for the person, stopped by a check, quiet, or done, from its last check
 * run and when its agent last wrote its transcript. Nothing logged means it ended.
 */
export declare function signalOf(last: CheckLine | undefined, now: number, activeAt: number | null): Signal;
