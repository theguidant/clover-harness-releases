import { realpathSync } from "node:fs";
import { ProgramFault, runProgram, variablesOf } from "./run.js";
const TIME_LIMIT_MS = 5000;
/**
 * Which of these files some program still has open, asked of lsof, a program that lists open files and comes with macOS
 * and most Linux systems. Nothing when it can't be asked, so the caller knows that it does not know.
 */
export function openFiles(files, run = runProgram) {
    if (files.length === 0) {
        return new Set();
    }
    const real = new Map(files.map((file) => [realpathSync(file), file]));
    try {
        // It ends with 1 also when only some of the files are open, so what it printed is what counts.
        const { stdout } = run("lsof", ["-w", "-Fn", "--", ...real.keys()], variablesOf(process.env), TIME_LIMIT_MS);
        const named = stdout.split("\n").flatMap((line) => real.get(line.slice(1)) ?? []);
        return new Set(named);
    }
    catch (error) {
        if (error instanceof ProgramFault) {
            return undefined;
        }
        throw error;
    }
}
