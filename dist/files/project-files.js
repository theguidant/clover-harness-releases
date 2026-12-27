import { existsSync } from "node:fs";
/** The folder the harness keeps its own files in, inside a project. */
export const HARNESS_DIR = ".harness";
/** The first comment line of every file of its own the harness writes where the format takes a comment. */
export const WRITTEN_BY = "# Written by Clover Harness. Change it through the harness's setup command.";
/**
 * A file that is the harness's from the first character to the last.
 * `empty` says when a file that was there before holds nothing, for a kind of file some tool writes an empty copy of.
 */
export function wholeFile(path, content, empty) {
    const file = { path, whole: true, merge: () => content, part: (text) => text };
    return empty === undefined ? file : { ...file, empty };
}
/** A file the project also writes in. Setup changes the harness's part and nothing else. */
export function sharedFile(path, format) {
    return {
        path,
        whole: false,
        part: (text) => format.part(text),
        merge(existing) {
            const right = existing !== undefined && format.part(existing) === format.wanted;
            return right ? existing : format.withPart(existing);
        },
    };
}
/** Stops when the project folder is not there, so nothing is ever written into a folder made by mistake. */
export function requireProject(projectDir) {
    if (!existsSync(projectDir)) {
        throw new Error(`The project folder does not exist: ${projectDir}`);
    }
}
