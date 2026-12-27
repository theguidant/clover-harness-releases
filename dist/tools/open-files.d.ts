import { type RunProgram } from "./run.js";
/**
 * Which of these files some program still has open, asked of lsof, a program that lists open files and comes with macOS
 * and most Linux systems. Nothing when it can't be asked, so the caller knows that it does not know.
 */
export declare function openFiles(files: readonly string[], run?: RunProgram): ReadonlySet<string> | undefined;
