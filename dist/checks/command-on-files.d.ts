import { type RunProgram } from "../tools/run.js";
import { type Check } from "./check.js";
/**
 * Runs a command of the project's on the files it is handed: its linter, its type check, its tests.
 * The item names the command for each moment as words, and no shell reads them. The command runs in the project folder,
 * or in the folder of it the item names, and passes when it ends with status 0.
 * A program that is missing, or that runs past the item's time limit, fails the check. The check knows no tool and no language.
 */
export declare function commandOnFiles(run?: RunProgram, env?: NodeJS.ProcessEnv): Check;
