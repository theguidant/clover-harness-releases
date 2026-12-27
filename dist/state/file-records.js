import { createHash, randomUUID } from "node:crypto";
import { renameSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { Unusable } from "../errors.js";
import { readBytes, sha256, writeJson } from "../files/json.js";
import { readNote, sessionFile, stateFile } from "./state-file.js";
/** What one check noted of files: what it judged by, and the fingerprint of each file at the time. */
const FileRecord = z.strictObject({
    basis: z.string(),
    files: z.record(z.string(), z.string()),
});
function recordFile({ record, projectDir, item }) {
    return record === "passes"
        ? stateFile(projectDir, record, `${item}.json`)
        : sessionFile(projectDir, `let-go/${item}`, record.letGoIn);
}
/** The fingerprint of a file's bytes, or nothing when the system will not open it. */
export function fingerprint(projectDir, file) {
    try {
        return createHash("sha256").update(readBytes(join(projectDir, file), file)).digest("hex");
    }
    catch (error) {
        if (error instanceof Unusable) {
            return undefined;
        }
        throw error;
    }
}
/** The files a record holds. A record that is not there, cannot be read or was judged otherwise vouches for none: they are checked again. */
function held(key) {
    const record = readNote(recordFile(key), FileRecord);
    return new Map(record?.basis === key.basis ? Object.entries(record.files) : []);
}
/** Two agents may write at once, so the record is put in place whole. A note that is lost that way costs one more check. */
function write(file, record) {
    const draft = `${file}.${randomUUID()}`;
    writeJson(draft, record);
    renameSync(draft, file);
}
/**
 * Sets files next to a record: it holds a file only with the very bytes the file has now.
 * A file that changes before it is noted is not noted, because nobody knows which text the check read.
 */
export function compareFiles(key, files) {
    const before = held(key);
    const marks = new Map(files.map((file) => [file, fingerprint(key.projectDir, file)]));
    return {
        open: files.filter((file) => {
            const mark = marks.get(file);
            return mark === undefined || before.get(file) !== mark;
        }),
        note(noted) {
            const now = new Map(held(key));
            for (const file of noted) {
                const mark = marks.get(file);
                if (mark !== undefined && fingerprint(key.projectDir, file) === mark) {
                    now.set(file, mark);
                }
            }
            write(recordFile(key), { basis: key.basis, files: Object.fromEntries(now) });
        },
    };
}
/** What a check that judges the whole project noted: the state of the project's files it passed on. */
const ProjectRecord = z.strictObject({ state: z.string() });
/**
 * The pass of a check that judges the whole project. `judged` differs whenever what it runs does, so two moments or two tasks
 * that run the same thing share one pass. `files` gives every file its outcome depends on: a new one, one that is gone and
 * one with other bytes each make another state.
 */
export function projectPass(projectDir, judged, files) {
    const file = stateFile(projectDir, "passes", `project/${sha256(judged)}.json`);
    const stateNow = () => sha256(JSON.stringify(files().toSorted().map((name) => [name, fingerprint(projectDir, name) ?? null])));
    const state = stateNow();
    return {
        held: readNote(file, ProjectRecord)?.state === state,
        note() {
            if (stateNow() === state) {
                write(file, { state });
            }
        },
    };
}
