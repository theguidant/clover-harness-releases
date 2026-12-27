import { existsSync, realpathSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
/** A file's path from a folder, or nothing when the file lies outside that folder. */
export function placeInside(dir, file) {
    const place = relative(dir, file);
    return place === ".." || place.startsWith(`..${sep}`) || isAbsolute(place) ? undefined : place;
}
/** A path with every link on its way followed, or nothing when nothing is there. */
function realPath(path) {
    return existsSync(path) ? realpathSync.native(path) : undefined;
}
/** A path with every link on its way followed, for a file or folder that may not be there yet: its nearest folder that is, then the rest as written. */
function realPathToBe(path) {
    const full = resolve(path);
    const real = realPath(full);
    if (real !== undefined) {
        return real;
    }
    const parent = dirname(full);
    return parent === full ? full : join(realPathToBe(parent), basename(full));
}
/** Whether two paths name one file or folder: as they are written, or with every link followed when both are there. */
export function sameFile(one, other) {
    if (resolve(one) === resolve(other)) {
        return true;
    }
    const real = realPath(one);
    return real !== undefined && real === realPath(other);
}
/**
 * A file's place in a project, with forward slashes, whatever name of the folder its path goes by.
 * Nothing when the file is not there, or lies outside the project.
 */
export function placeInProject(projectDir, file) {
    const realFile = realPath(file);
    return realFile === undefined ? undefined : placeInside(realpathSync.native(projectDir), realFile)?.split(sep).join("/");
}
/**
 * The place in a project of a file about to be written, with forward slashes, whatever name of the folder its path goes by.
 * The file need not be there yet. Nothing when it lies outside the project.
 */
export function placeInProjectToBe(projectDir, file) {
    return placeInside(realPathToBe(projectDir), realPathToBe(file))?.split(sep).join("/");
}
