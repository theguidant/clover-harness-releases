import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { writeJson } from "../files/json.js";
import { fileNameOf, forgetIdle, readNote, stateFile } from "./state-file.js";
/**
 * Notes of one kind, a file per agent in a folder of their own under the state folder: the session's main agent when no
 * sub-agent is named. Both names are the agent's to choose, so neither names the file as it is. An agent's first note is
 * also when the notes that are a week old go.
 */
export function agentNotes(folder, schema, none) {
    return (projectDir, session, subAgent, change) => {
        const file = stateFile(projectDir, folder, `${fileNameOf(subAgent === undefined ? session : JSON.stringify([session, subAgent]))}.json`);
        const known = readNote(file, schema);
        const next = change(known ?? none);
        if (known === undefined) {
            mkdirSync(dirname(file), { recursive: true });
            forgetIdle(dirname(file), file);
        }
        writeJson(file, next);
        return next;
    };
}
