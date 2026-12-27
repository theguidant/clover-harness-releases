import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileNameOf, forgetIdle, stateFile } from "./state-file.js";
/** The folder under the state folder that holds the notes: one empty file per load. */
const NOTES_DIR = "loaded-skills";
/**
 * The file that says one agent loaded one skill. A sub-agent does not get the skills its main agent loaded,
 * so the note is kept per agent: the session's main agent when no sub-agent is named.
 * The three names are the agent's to choose, so they do not name the file as they are.
 */
function noteFile(projectDir, session, subAgent, skill) {
    const who = subAgent === undefined ? [session] : [session, subAgent];
    return stateFile(projectDir, NOTES_DIR, fileNameOf(JSON.stringify([who, skill])));
}
/** Notes that an agent loaded a skill. A note is also when those that are a week old go. */
export function noteLoaded(projectDir, session, subAgent, skill) {
    const file = noteFile(projectDir, session, subAgent, skill);
    mkdirSync(dirname(file), { recursive: true });
    forgetIdle(dirname(file), file);
    writeFileSync(file, "");
}
/** Whether an agent loaded a skill in this session. */
export function hasLoaded(projectDir, session, subAgent, skill) {
    return existsSync(noteFile(projectDir, session, subAgent, skill));
}
