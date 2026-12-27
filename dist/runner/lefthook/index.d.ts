import type { RunProgram } from "../../tools/run.js";
import type { Runner } from "../runner.js";
/**
 * lefthook: runs the checks that are on at a commit. Its file is written from the items, and git's hooks kept installed.
 * Each hook starts the harness, which starts lefthook from the tool source through the given way of starting a program.
 */
export declare function lefthookRunner(run: RunProgram): Runner;
