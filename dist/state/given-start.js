import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { forgetIdle, readNote, sessionFile } from "./state-file.js";
const FOLDER = "given-start";
/** What a session was given at its start. `rules` is the fingerprint of the harness's rules then, when the project had them. */
const GivenStart = z.strictObject({ rules: z.string().min(1).optional() });
/** What a session was given at its start, or nothing when it had none: it was open before the harness was set up. */
export function givenStart(projectDir, session) {
    return readNote(sessionFile(projectDir, FOLDER, session), GivenStart);
}
/** Notes that a session was given its start, with the rules as they are now. */
export function noteGivenStart(projectDir, session, rules) {
    const file = sessionFile(projectDir, FOLDER, session);
    mkdirSync(dirname(file), { recursive: true });
    forgetIdle(dirname(file), file);
    writeJson(file, rules === undefined ? {} : { rules });
}
