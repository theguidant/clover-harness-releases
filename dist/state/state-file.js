import { readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { Unusable } from "../errors.js";
import { readJson, sha256 } from "../files/json.js";
import { HARNESS_DIR, requireProject } from "../files/project-files.js";
/** The folder under the harness's folder that holds what the harness keeps between two runs. */
export const STATE_DIR = "state";
/** What the harness keeps of a session is kept this long after it last changed. */
const KEPT_MS = 7 * 24 * 60 * 60 * 1000;
/**
 * Removes everything in one folder of notes that has not changed for longer than notes are kept, but for the one named.
 * Another run may be doing the same at this moment, so an entry that is already gone is passed over.
 */
export function forgetIdle(dir, keep) {
    const oldest = Date.now() - KEPT_MS;
    for (const entry of readdirSync(dir)) {
        const path = join(dir, entry);
        const changed = statSync(path, { throwIfNoEntry: false })?.mtimeMs;
        if (path !== keep && changed !== undefined && changed < oldest) {
            rmSync(path, { recursive: true, force: true });
        }
    }
}
/**
 * What the harness noted for itself between two runs. Nothing when the file is not there or cannot be read:
 * such a note only saves work or counts tries, so without it a check runs again and a count starts again.
 */
export function readNote(path, schema) {
    try {
        return readJson(path, schema);
    }
    catch (error) {
        if (error instanceof Unusable) {
            return undefined;
        }
        throw error;
    }
}
/**
 * A name for a file from an id that is the agent's to choose, such as a session's or a sub-agent's.
 * Such an id never names a file as it is, so none can reach another folder and none is refused for its shape.
 */
export function fileNameOf(id) {
    return sha256(id);
}
/** A place under the state folder of a project. Stops when the project folder is not there. */
export function stateFile(projectDir, ...parts) {
    requireProject(projectDir);
    return join(projectDir, HARNESS_DIR, STATE_DIR, ...parts);
}
/** The file that holds what the harness noted of one session. */
export function sessionFile(projectDir, folder, session) {
    return stateFile(projectDir, folder, `${fileNameOf(session)}.json`);
}
