import { isAbsolute, join } from "node:path";
/** The name of the harness's own folder inside the user's data folder. */
const FOLDER = "clover-harness";
/** The user's data folder under the home folder, for when XDG names none. */
const DEFAULT_DATA = [".local", "share"];
/**
 * The harness's own folder in the user's data folder: the one XDG names, or its default when none is set or it is not
 * a full path. It holds what the harness keeps for this user apart from any project: its program, one folder per
 * version, and the tools it installs.
 */
export function sharedFolder(env, homeDir) {
    const named = env.XDG_DATA_HOME;
    const dataDir = named !== undefined && isAbsolute(named) ? named : join(homeDir, ...DEFAULT_DATA);
    return join(dataDir, FOLDER);
}
/** The variable a shell script keeps that folder in. */
export const SHARED_FOLDER_VARIABLE = "harness_shared";
/**
 * The same rule as lines of a shell script, for a script that runs before the harness program can. They set the
 * variable to the folder. The script works the folder out when it runs, so no one person's home folder is written
 * into a file that is committed with a project.
 *
 * A shell knows the home folder from HOME alone. With no HOME set the lines name a folder at the root, where the
 * program is never kept, so the script finds no program and says so.
 */
export const SHARED_FOLDER_LINES = [
    'case "${XDG_DATA_HOME:-}" in',
    `  /*) ${SHARED_FOLDER_VARIABLE}="$XDG_DATA_HOME"/${FOLDER} ;;`,
    `  *) ${SHARED_FOLDER_VARIABLE}="$HOME"/${DEFAULT_DATA.join("/")}/${FOLDER} ;;`,
    "esac",
];
