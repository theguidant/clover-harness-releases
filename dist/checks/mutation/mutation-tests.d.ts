import { type RunProgram } from "../../tools/run.js";
import { type Check } from "../check.js";
/**
 * Tests the tests of the code a task wrote (decision-116): the project's own program plants small faults in those lines,
 * one at a time, and runs the tests that reach each. A fault with which every test still passes needs a test, or a line on
 * the task that says why it does not matter. Runs once, before the task is marked Done, for it takes minutes. Off in a
 * project with a low risk level. Past its time limit it lets the task through, and the end report says it did not run to its end.
 */
export declare function mutationTests(run?: RunProgram, env?: NodeJS.ProcessEnv): Check;
