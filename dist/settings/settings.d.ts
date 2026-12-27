import { Settings, SettingsAnswers } from "../contracts/settings.js";
export declare const SETTINGS_PATH = ".harness/settings.json";
/** Adds the fingerprint of the answers. The same answers always give the same fingerprint. */
export declare function sealSettings(answers: SettingsAnswers): Settings;
/** False when the answers were changed after they were sealed. */
export declare function isSealed(settings: Settings): boolean;
/** The project's settings, or nothing when setup has not run yet. */
export declare function readSettings(projectDir: string): Settings | undefined;
/**
 * A file that holds sealed settings, for a reader that goes on without it. What the file holds counts only while
 * the file can be used and its settings still fit their fingerprint. Otherwise the reader gets one sentence that says why not.
 * Nothing of either for a file that is not there. Any other error is a fault in the harness and is passed on.
 */
export declare function trusted<Held>(path: string, read: () => Held | undefined, settingsIn: (held: Held) => Settings): {
    held: Held | undefined;
    problem: string | undefined;
};
/** The settings file for a reader that has no lock to compare it with, or why it does not count. */
export declare function sealedSettings(projectDir: string): {
    settings: Settings | undefined;
    problem: string | undefined;
};
