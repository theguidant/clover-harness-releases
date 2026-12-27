import { existsSync } from "node:fs";
import { join } from "node:path";
import { Settings, SettingsAnswers } from "../contracts/settings.js";
import { cannotBeRead, Unusable } from "../errors.js";
import { readJson, sha256 } from "../files/json.js";
import { HARNESS_DIR } from "../files/project-files.js";
export const SETTINGS_PATH = `${HARNESS_DIR}/settings.json`;
/** Adds the fingerprint of the answers. The same answers always give the same fingerprint. */
export function sealSettings(answers) {
    const ordered = SettingsAnswers.parse(answers);
    return { ...ordered, fingerprint: sha256(JSON.stringify(ordered)) };
}
/** False when the answers were changed after they were sealed. */
export function isSealed(settings) {
    return sealSettings(settings).fingerprint === settings.fingerprint;
}
/** The project's settings, or nothing when setup has not run yet. */
export function readSettings(projectDir) {
    const file = join(projectDir, SETTINGS_PATH);
    return existsSync(file) ? readJson(file, Settings, SETTINGS_PATH) : undefined;
}
/** Why settings kept in a file no longer count: one wording for every file that holds them. */
function changedByHand(path) {
    return `${path} was changed by hand: the settings in it no longer fit their fingerprint.`;
}
/**
 * A file that holds sealed settings, for a reader that goes on without it. What the file holds counts only while
 * the file can be used and its settings still fit their fingerprint. Otherwise the reader gets one sentence that says why not.
 * Nothing of either for a file that is not there. Any other error is a fault in the harness and is passed on.
 */
export function trusted(path, read, settingsIn) {
    try {
        const held = read();
        return held !== undefined && !isSealed(settingsIn(held)) ? { held: undefined, problem: changedByHand(path) } : { held, problem: undefined };
    }
    catch (error) {
        if (!(error instanceof Unusable)) {
            throw error;
        }
        return { held: undefined, problem: cannotBeRead(path, error) };
    }
}
/** The settings file for a reader that has no lock to compare it with, or why it does not count. */
export function sealedSettings(projectDir) {
    const { held, problem } = trusted(SETTINGS_PATH, () => readSettings(projectDir), (settings) => settings);
    return { settings: held, problem };
}
