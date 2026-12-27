import { z } from "zod";
import { readdirSync, rmdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { cannotBeRead, Unusable } from "../errors.js";
import { readTextIfThere, sha256, writeText } from "../files/json.js";
/** What setup does to a file that is not as it must be. */
export const Change = z.enum(["created", "updated", "repaired", "removed"]);
/** What setup and the check command say about a shared file nothing plans any more. */
export function leftBehindNote(path) {
    return `${path}: an earlier setup wrote in this file and this harness no longer does. Take the harness's part out by hand.`;
}
/** Why setup cannot use a file it must read. Setup cannot put this right, so the sentence says who can. */
export function unreadableNote(path, error) {
    return `${cannotBeRead(path, error)} Put that file right by hand, or move it away, then run setup again.`;
}
/** Why setup will not write a file. */
export function inTheWay(path) {
    return `${path} is in the way: setup did not write it. Move it away, then run setup again.`;
}
function changeOf(file, existing, wanted, written) {
    if (wanted === existing) {
        return "none";
    }
    if (existing === undefined) {
        return "created";
    }
    if (wanted === undefined) {
        return "removed";
    }
    if (written === undefined) {
        return file.whole && file.empty?.(existing) !== true ? "foreign" : "updated";
    }
    const part = file.part(existing);
    return part !== undefined && sha256(part) === written.sha256 ? "updated" : "repaired";
}
/**
 * Both sides of a planned file, or why what lies in its place cannot be read:
 * the system will not open it, or its text is not what the harness can work its part into.
 * Any other failure is a fault, and is thrown.
 */
function sidesOf(projectDir, file) {
    try {
        const existing = readTextIfThere(join(projectDir, file.path), file.path);
        return { existing, wanted: file.merge(existing) };
    }
    catch (error) {
        if (error instanceof Unusable) {
            return { unreadable: unreadableNote(file.path, error) };
        }
        throw error;
    }
}
/**
 * Sets the planned files next to the project and to what the last setup wrote.
 * Reads only; setup and the check command both start here.
 */
export function compare(projectDir, files, previous) {
    const result = { steps: [], foreign: [], unreadable: [], lockFiles: [], leftBehind: [] };
    const planned = new Set();
    for (const file of files) {
        if (planned.has(file.path)) {
            throw new Error(`Two parts of the harness plan the same file: ${file.path}`);
        }
        planned.add(file.path);
        const written = previous?.files.find((locked) => locked.path === file.path);
        const sides = sidesOf(projectDir, file);
        if ("unreadable" in sides) {
            result.unreadable.push(sides.unreadable);
            // Nothing is planned for a file that cannot be read, so the lock goes on listing it as it did.
            result.lockFiles.push(...(written === undefined ? [] : [written]));
            continue;
        }
        const { existing, wanted } = sides;
        const change = changeOf(file, existing, wanted, written);
        if (change === "foreign") {
            result.foreign.push(file.path);
        }
        else {
            result.steps.push({ path: file.path, wanted, change });
        }
        const part = wanted === undefined ? undefined : file.part(wanted);
        if (part !== undefined) {
            result.lockFiles.push({ path: file.path, sha256: sha256(part), whole: file.whole });
        }
    }
    for (const written of previous?.files ?? []) {
        if (planned.has(written.path) || readTextIfThere(join(projectDir, written.path), written.path) === undefined) {
            continue;
        }
        if (written.whole) {
            result.steps.push({ path: written.path, wanted: undefined, change: "removed" });
        }
        else {
            result.leftBehind.push(written.path);
        }
    }
    return result;
}
/**
 * A file that is always the harness's own and that the lock does not list: the settings and the lock itself.
 * When the text setup last wrote is known, a file that differs from it was changed by hand.
 */
export function compareOwn(projectDir, path, wanted, lastWritten) {
    const existing = readTextIfThere(join(projectDir, path));
    if (existing === wanted) {
        return { path, wanted, change: "none" };
    }
    if (existing === undefined) {
        return { path, wanted, change: "created" };
    }
    return { path, wanted, change: lastWritten !== undefined && existing !== lastWritten ? "repaired" : "updated" };
}
/**
 * Removes each folder a removed file left empty, from the file's own folder up. The project folder stays.
 * Git keeps no empty folder, so without this a project would differ from its next clone.
 */
function removeEmptied(projectDir, path) {
    for (let folder = dirname(path); folder !== "." && readdirSync(join(projectDir, folder)).length === 0; folder = dirname(folder)) {
        rmdirSync(join(projectDir, folder));
    }
}
/** Does one step. Gives back what it did, or nothing when the file was already right. */
export function apply(projectDir, step) {
    if (step.change === "none") {
        return [];
    }
    const file = join(projectDir, step.path);
    if (step.wanted === undefined) {
        rmSync(file);
        removeEmptied(projectDir, step.path);
    }
    else {
        writeText(file, step.wanted);
    }
    return [{ path: step.path, change: step.change }];
}
