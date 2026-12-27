import { existsSync } from "node:fs";
import { join } from "node:path";
import { Lock } from "../contracts/lock.js";
import { Answers } from "../contracts/settings.js";
import { readJson } from "../files/json.js";
import { HARNESS_DIR } from "../files/project-files.js";
import { SETTINGS_PATH, trusted } from "../settings/settings.js";
export const LOCK_PATH = `${HARNESS_DIR}/lock.json`;
const NO_SETUP = "Setup has not run in this project.";
/** What setup last wrote, or nothing when setup has not run yet. Throws when the lock cannot be read. */
function readLock(projectDir) {
    const file = join(projectDir, LOCK_PATH);
    return existsSync(file) ? readJson(file, Lock, LOCK_PATH) : undefined;
}
/**
 * The lock for the parts that can go on without it: setup writes it again, the check command reports it.
 * When it cannot be trusted, they get one sentence that says so and why, in place of the lock:
 * it cannot be read, it is gone from a project that is set up, or the settings in it were changed by hand.
 */
export function lastLock(projectDir) {
    const { held: lock, problem } = trusted(LOCK_PATH, () => readLock(projectDir), (held) => held.settings);
    const gone = lock === undefined && problem === undefined && existsSync(join(projectDir, SETTINGS_PATH));
    return { lock, problem: gone ? `${LOCK_PATH} is missing, though ${SETTINGS_PATH} shows that setup ran here.` : problem };
}
/** The harness version a project is set up with. Nothing when it has no lock, or one that cannot be trusted. */
export function versionOf(projectDir) {
    return lastLock(projectDir).lock?.settings.harnessVersion;
}
/**
 * The lock for a part that cannot work without it: a hook, the check command.
 * It gets the lock, or the one sentence that says why there is none it can use.
 */
export function usableLock(projectDir) {
    const { lock, problem } = lastLock(projectDir);
    return lock === undefined ? { problem: problem ?? NO_SETUP } : { lock };
}
/** The lock for a command that only reports or follows setup: it stops with the sentence that says why there is none it can use. */
export function requireLock(projectDir) {
    const last = usableLock(projectDir);
    if (!("lock" in last)) {
        throw new Error(last.problem);
    }
    return last.lock;
}
/**
 * Every answer the project is set up with. A lock from before a question was added lacks its answer and gets the default,
 * the one setup gives it at its next run. So a newer harness never stops a project's hooks over a setting it added.
 */
export function answersIn(lock, defaults) {
    return Answers.parse({ ...defaults, ...lock.settings });
}
