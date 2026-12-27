import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { LOCK_PATH } from "./lock.js";
/** What stands at the root of a repository: a folder, or a file in a worktree or a submodule. */
const REPOSITORY = ".git";
/**
 * The project a folder is in: the folder itself or the nearest one above it that the harness set up, as git finds its
 * repository. The search ends at the repository's root, so a repository within a project is no part of that project.
 * A folder in no project is returned as it is, for setup to begin there.
 */
export function projectAround(folder) {
    let at = folder;
    while (!existsSync(join(at, LOCK_PATH))) {
        const above = dirname(at);
        if (above === at || existsSync(join(at, REPOSITORY))) {
            return folder;
        }
        at = above;
    }
    return at;
}
