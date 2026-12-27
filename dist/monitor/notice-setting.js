import { mkdirSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { readNote } from "../state/state-file.js";
/** Whether this person wants notifications. It is theirs and holds in every project, so it is kept apart from any project's settings. */
const Setting = z.strictObject({ on: z.boolean() });
const fileIn = (sharedDir) => join(sharedDir, "notifications.json");
/** On until the person turns them off. */
export function noticesOn(sharedDir) {
    return readNote(fileIn(sharedDir), Setting)?.on ?? true;
}
export function turnNotices(sharedDir, on) {
    mkdirSync(sharedDir, { recursive: true });
    writeJson(fileIn(sharedDir), { on });
}
