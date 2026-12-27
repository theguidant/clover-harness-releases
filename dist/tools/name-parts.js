/** How many bytes the file names of one command may take together. The shortest limit of a system for one command is about 32,000. */
export const NAMES_ROOM = 20_000;
/**
 * Stops on a file a tool answered for that it was not handed. A tool is handed files by name, in parts, and
 * an answer about any other file is one the harness did not ask for and cannot place.
 */
export function mustBeHanded(who, handed, file) {
    if (!handed.includes(file)) {
        throw new Error(`${who} answered for "${file}", which it was not handed.`);
    }
}
/** The names in parts, each short enough to be named in one command, in their order. No names, no part. */
export function partsOf(names) {
    const parts = [];
    let room = 0;
    for (const name of names) {
        const part = parts.at(-1);
        const size = Buffer.byteLength(name);
        if (part === undefined || room < size) {
            parts.push([name]);
            room = NAMES_ROOM - size;
        }
        else {
            part.push(name);
            room -= size;
        }
    }
    return parts;
}
