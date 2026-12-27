import type { CommandOptions } from "../contracts/command.js";
import type { Moment } from "../contracts/moment.js";
import { type Ran, type RunProgram } from "../tools/run.js";
import type { VersionControl } from "../version-control/version-control.js";
/** A file as an argument no program reads as an option: one whose name starts with a dash is named as a path. */
export declare function asArgument(file: string): string;
/**
 * What a command printed, as a message shows it: its output, then its error output. Tools differ in which one they report on,
 * so each gets half the room when both are long, and one gets the room the other leaves.
 */
export declare function shown(ran: Ran): string[];
/** What starts a command: the way to run a program, and the environment the harness was started in. */
export interface Starting {
    run: RunProgram;
    env: NodeJS.ProcessEnv;
    versionControl: VersionControl;
}
/** What came of a command: what it printed and how it ended, or why it did not run to its end. */
type Came = {
    ran: Ran;
} | {
    notRun: string;
    tooLong: boolean;
};
/**
 * Runs the command an item of the project names for a moment, in the project's folder or in the folder of it the item names.
 * `handing` gives what it is handed after its own words: the arguments, and how many files they name. `from` names a file
 * of the project from the folder the command runs in. No shell reads the words. The environment is less the variables git
 * points its hooks with: a command that uses git on a folder of its own, as a test does, must reach that folder's repository.
 */
export declare function runOwnCommand({ run, env, versionControl }: Starting, { projectDir, moment }: {
    projectDir: string;
    moment: Moment;
}, { commands, folder, timeLimitSeconds }: CommandOptions, handing: (from: (file: string) => string) => {
    handed: string[];
    files: number;
}): Came & {
    command: string;
};
export {};
