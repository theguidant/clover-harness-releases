import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { forgetIdle, readNote, sessionFile, stateFile } from "./state-file.js";
/** What is noted of a session that is a side chat (decision-169). */
const SideNote = z.strictObject({
    /** The session it was copied from: the main chat's, or an earlier one of the main chat. */
    main: z.string().min(1),
    /** Whether its agent was told that it is a side chat. */
    told: z.boolean(),
    /** Whether the user made it an ordinary chat. */
    ended: z.boolean(),
    /** Up to when it knows what happened in the main chat. Nothing before the first time it caught up. */
    syncedTo: z.string().optional(),
});
/** What a side chat hands to its main chat. The side chat writes it, and the main chat notes that it was told. */
const Handover = z.strictObject({
    side: z.string().min(1),
    main: z.string().min(1),
    at: z.iso.datetime(),
    /** Each thing in one line, such as "TASK-12 Export the dates". */
    what: z.array(z.string().min(1)).min(1),
    told: z.boolean(),
});
const SIDES = "side-chats";
const HANDOVERS = "handovers";
export function readSideNote(projectDir, session) {
    return readNote(sessionFile(projectDir, SIDES, session), SideNote);
}
function write(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    forgetIdle(dirname(file), file);
    writeJson(file, value);
}
export function noteSide(projectDir, session, note) {
    write(sessionFile(projectDir, SIDES, session), note);
}
/** The file of one handover: a side chat hands over at most once in a millisecond. */
const handoverFile = (projectDir, { side, at }) => sessionFile(projectDir, HANDOVERS, `${side} ${at}`);
export function noteHandover(projectDir, handover) {
    write(handoverFile(projectDir, handover), handover);
}
/** Everything side chats handed over that is still noted, oldest first. */
export function handovers(projectDir) {
    const dir = stateFile(projectDir, HANDOVERS);
    if (!existsSync(dir)) {
        return [];
    }
    return readdirSync(dir)
        .flatMap((name) => readNote(join(dir, name), Handover) ?? [])
        .toSorted((a, b) => a.at.localeCompare(b.at));
}
