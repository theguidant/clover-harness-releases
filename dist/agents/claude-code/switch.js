import { join } from "node:path";
import * as z from "zod";
import { cannotBeRead } from "../../errors.js";
import { parseJson, readTextIfThere } from "../../files/json.js";
import { LOCAL_SETTINGS_FILE, SETTINGS_FILE } from "./native.js";
/** The setting that turns every hook off. Claude Code takes it from the first file below that sets it. */
const SWITCH = "disableAllHooks";
const Settings = z.looseObject({ [SWITCH]: z.boolean().optional() });
/** What a settings file says about the switch, or nothing when it is not there, is empty or does not set it. */
function saysIn(file, name) {
    const text = readTextIfThere(file, name);
    return text === undefined || text.trim() === "" ? undefined : parseJson(text, Settings, name)[SWITCH];
}
/**
 * Why the harness cannot count on Claude Code's hooks in a project, or nothing when they are on.
 * The order is Claude Code's own: the project's local file, the project's shared file, then the user's file.
 * A file further down cannot switch them off again once one above says they are on.
 * A file that cannot be read may hold the switch, so the harness cannot tell and says so.
 * Not seen from here: settings an administrator manages, and settings given on Claude Code's command line.
 */
export function hooksOff({ projectDir, homeDir }) {
    const userFile = join(homeDir, SETTINGS_FILE);
    const files = [
        { file: join(projectDir, LOCAL_SETTINGS_FILE), name: LOCAL_SETTINGS_FILE },
        { file: join(projectDir, SETTINGS_FILE), name: SETTINGS_FILE },
        { file: userFile, name: userFile },
    ];
    for (const { file, name } of files) {
        let off;
        try {
            off = saysIn(file, name);
        }
        catch (error) {
            return `${cannotBeRead(name, error)} So the harness cannot tell whether the hooks are on.`;
        }
        if (off !== undefined) {
            return off ? `${name} sets "${SWITCH}" to true.` : undefined;
        }
    }
    return undefined;
}
