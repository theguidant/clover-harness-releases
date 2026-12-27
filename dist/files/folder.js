import { lstatSync, readdirSync } from "node:fs";
import { join } from "node:path";
/** Whether a plain file is at a path: no folder, no link, and nothing that is not there. */
export function isPlainFile(path) {
    return lstatSync(path, { throwIfNoEntry: false })?.isFile() === true;
}
/** Every file under a folder, at any depth, by its full path, in one fixed order. */
export function filesUnder(dir) {
    return readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .sort();
}
