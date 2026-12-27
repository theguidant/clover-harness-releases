import { mkdirSync, rmSync } from "node:fs";
import { dirname } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { forgetIdle, readNote, sessionFile } from "./state-file.js";
/** What an agent works on while the user is away, in the order the modes come (decision-162). */
export const AwayMode = z.enum(["tasks", "review", "test", "prepare"]);
/** The modes of an away mode that names none. */
export const USUAL_MODES = ["tasks", "test"];
/** What is known of a session whose user is away. */
const Away = z.strictObject({
    since: z.iso.datetime(),
    /** When the agent stops and reports. */
    until: z.iso.datetime(),
    /** The modes that are left, in order. The first is the one that is on. None are left when the work is through. */
    modes: z.array(AwayMode),
    /** What the user typed besides the modes and the time. */
    words: z.string().optional(),
    /** Whether the user allowed the agent to push. */
    push: z.boolean(),
    /** The tasks that wait for the user, each with why. */
    held: z.array(z.strictObject({ task: z.string(), why: z.string() })),
    /** What came of each mode that is through. */
    came: z.array(z.strictObject({ mode: AwayMode, what: z.string() })),
    /** The tries to finish in a row with no tool call in between. */
    idle: z.number().int().nonnegative(),
    /** What the agent waits for in the background. It counts for one finish. */
    waits: z.string().optional(),
    /** Whether the agent was told that the time is up. */
    timeTold: z.boolean(),
    /** The system's number of the program that holds the machine awake. */
    heldAwakeBy: z.number().int().positive().optional(),
});
const FOLDER = "away";
/** What is known of a session whose user is away. Nothing when they are not. */
export function readAway(projectDir, session) {
    return readNote(sessionFile(projectDir, FOLDER, session), Away);
}
export function noteAway(projectDir, session, away) {
    const file = sessionFile(projectDir, FOLDER, session);
    mkdirSync(dirname(file), { recursive: true });
    forgetIdle(dirname(file), file);
    writeJson(file, away);
}
export function forgetAway(projectDir, session) {
    rmSync(sessionFile(projectDir, FOLDER, session), { force: true });
}
