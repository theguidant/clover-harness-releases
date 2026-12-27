import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { forgetIdle, readNote, sessionFile, stateFile } from "./state-file.js";
const FOLDER = "sessions";
/**
 * What the harness notes of a session the first time one of its hooks runs: where the agent keeps its own transcript,
 * and the host the session runs in, so a screen can show what was said and act on the session. Never the text itself.
 */
export const SessionRecord = z.strictObject({
    session: z.string().min(1),
    agent: z.string().min(1),
    firstSeen: z.string().min(1),
    /** The agent's own transcript file, when its hook message names one. */
    transcript: z.string().min(1).optional(),
    /** The session it is a side chat of, when the harness opened it as one. Any other is found out from its transcript. */
    sideOf: z.string().min(1).optional(),
    /** The program the session runs in and where, when it is one the harness can reach. */
    host: z.strictObject({ id: z.string().min(1), address: z.record(z.string(), z.string()) }).optional(),
});
/** Notes a session once. A session already noted is left as it is, so this costs one look for a file on every later hook. */
export function rememberSession(projectDir, record) {
    const file = sessionFile(projectDir, FOLDER, record.session);
    if (existsSync(file)) {
        return;
    }
    mkdirSync(dirname(file), { recursive: true });
    forgetIdle(dirname(file), file);
    writeJson(file, record);
}
/** Every session noted in the project and not yet forgotten, newest first. */
export function knownSessions(projectDir) {
    const dir = stateFile(projectDir, FOLDER);
    if (!existsSync(dir)) {
        return [];
    }
    return readdirSync(dir)
        .map((name) => readNote(join(dir, name), SessionRecord))
        .filter((record) => record !== undefined)
        .sort((a, b) => b.firstSeen.localeCompare(a.firstSeen));
}
/** One noted session, or a plain refusal naming it. */
export function sessionRecord(projectDir, session) {
    const record = readNote(sessionFile(projectDir, FOLDER, session), SessionRecord);
    if (record === undefined) {
        throw new Error(`The harness has no record of session ${session}. Sessions are recorded when their first hook runs.`);
    }
    return record;
}
