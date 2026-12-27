import { rmSync } from "node:fs";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { inWords } from "../files/words.js";
import { readNote, sessionFile } from "./state-file.js";
/** Why an agent stops with failing checks. */
const Stopping = z.strictObject({ reason: z.string() });
/** Kept per session: the reason is one agent's. */
function noteFile(projectDir, session) {
    return sessionFile(projectDir, "stopping", session);
}
/** Notes why a session's agent will stop with failing checks, for its next finish. */
export function noteStopping(projectDir, session, reason) {
    if (!inWords(reason)) {
        throw new Error("Give the reason in words.");
    }
    writeJson(noteFile(projectDir, session), { reason: reason.replace(/\s+/g, " ").trim() });
}
/** The reason a session's agent gave, which counts for one finish only. Nothing when it gave none. */
export function takeStopping(projectDir, session) {
    const file = noteFile(projectDir, session);
    const reason = readNote(file, Stopping)?.reason;
    rmSync(file, { force: true });
    return reason;
}
