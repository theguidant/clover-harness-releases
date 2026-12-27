import { existsSync, rmSync } from "node:fs";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { readNote, sessionFile } from "./state-file.js";
/** How often in a row one check may block a finish before the agent may stop all the same (decision-61). */
const BLOCKS_IN_A_ROW = 3;
/** For each check that failed at the last finish, how often in a row it has. */
const Counts = z.record(z.string(), z.number());
/** Kept per session: the count is of one agent's tries. */
function countsFile(projectDir, session) {
    return sessionFile(projectDir, "blocked-finishes", session);
}
/** True when a check failed at the session's last finish. */
export function wasBlocked(projectDir, session) {
    return existsSync(countsFile(projectDir, session));
}
/** Starts every count of a session anew. */
export function forgetBlocks(projectDir, session) {
    rmSync(countsFile(projectDir, session), { force: true });
}
/**
 * Counts a finish against each check that failed at it, by the names of their items, and gives those that blocked often enough
 * and now let the agent go. Called once at every finish. A check that passed, or a new prompt, starts the count anew.
 * What counts is which check fails, not its words: the words hold line numbers, which move with every correction.
 */
export function letGoAt({ projectDir, session, firstTry }, failed) {
    const file = countsFile(projectDir, session);
    const before = new Map(Object.entries((firstTry ? undefined : readNote(file, Counts)) ?? {}));
    const counts = failed.map((item) => ({ item, times: (before.get(item) ?? 0) + 1 }));
    if (counts.length === 0) {
        forgetBlocks(projectDir, session);
    }
    else {
        writeJson(file, Object.fromEntries(counts.map(({ item, times }) => [item, times])));
    }
    return counts.filter(({ times }) => times > BLOCKS_IN_A_ROW).map(({ item }) => item);
}
