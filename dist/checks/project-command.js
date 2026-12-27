import { existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { ProgramFault, variablesOf } from "../tools/run.js";
/** How much of what a command printed a message shows, of its two outputs together. Several checks that fail together must fit what an agent's hook takes. */
const MOST_SHOWN = 2_500;
/** A file as an argument no program reads as an option: one whose name starts with a dash is named as a path. */
export function asArgument(file) {
    return file.startsWith("-") ? `./${file}` : file;
}
/** A command as a message names it: its own words, and how many file names it was handed. */
function named(words, names) {
    const handed = names === 0 ? "" : ` with the ${names === 1 ? "name of 1 file" : `names of ${String(names)} files`}`;
    return `\`${words.join(" ")}\`${handed}`;
}
/** What a program printed on one of its outputs, without the empty lines around it. Its first line keeps its indentation. */
function cleaned(output) {
    return output.replace(/^\s*\n/, "").trimEnd();
}
/** True for the second half of a character that takes two places in a text, where a text must not be cut. */
function isSecondHalf(code) {
    return code >= 0xdc00 && code <= 0xdfff;
}
/** One output as a message shows it, under a line that says which: all of it, or the end that fits the room, with how much is left out. */
function part(printed, called, room) {
    if (printed === "") {
        return [];
    }
    if (printed.length <= room) {
        return [`What ${called}:`, printed];
    }
    const cut = printed.length - room;
    const start = isSecondHalf(printed.charCodeAt(cut)) ? cut + 1 : cut;
    return [`The end of what ${called} (the first ${String(start)} of ${String(printed.length)} characters are left out):`, printed.slice(start)];
}
/**
 * What a command printed, as a message shows it: its output, then its error output. Tools differ in which one they report on,
 * so each gets half the room when both are long, and one gets the room the other leaves.
 */
export function shown(ran) {
    const output = cleaned(ran.stdout);
    const errors = cleaned(ran.stderr);
    const half = MOST_SHOWN / 2;
    const parts = [
        ...part(output, "it printed", MOST_SHOWN - Math.min(errors.length, half)),
        ...part(errors, "it printed as errors", MOST_SHOWN - Math.min(output.length, half)),
    ];
    return parts.length === 0 ? ["It printed nothing."] : parts;
}
/**
 * Runs the command an item of the project names for a moment, in the project's folder or in the folder of it the item names.
 * `handing` gives what it is handed after its own words: the arguments, and how many files they name. `from` names a file
 * of the project from the folder the command runs in. No shell reads the words. The environment is less the variables git
 * points its hooks with: a command that uses git on a folder of its own, as a test does, must reach that folder's repository.
 */
export function runOwnCommand({ run, env, versionControl }, { projectDir, moment }, { commands, folder, timeLimitSeconds }, handing) {
    const words = commands[moment];
    const [program, ...own] = words ?? [];
    if (words === undefined || program === undefined) {
        throw new Error(`An item that runs a command on files names no command for "${moment}".`);
    }
    const { handed, files } = handing((file) => (folder === undefined ? file : relative(folder, file).split(sep).join("/")));
    const command = named(words, files);
    const at = folder === undefined ? projectDir : join(projectDir, folder);
    if (!existsSync(at)) {
        return { command, notRun: `This project's check could not run: its folder "${String(folder)}" is not in the project.`, tooLong: false };
    }
    try {
        return { command, ran: run(program, [...own, ...handed], variablesOf(versionControl.withoutHookVariables(env)), timeLimitSeconds * 1000, at) };
    }
    catch (error) {
        if (!(error instanceof ProgramFault)) {
            throw error;
        }
        const notRun = [
            `This project's check could not run: ${error.message}`,
            `Its command is ${command}. The program is the project's own: the harness does not install it.`,
        ].join("\n");
        return { command, notRun, tooLong: error.tooLong };
    }
}
