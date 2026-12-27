import { LOCK_PATH } from "../lock/lock.js";
/** The project's last commit. Nothing in a project with no commit yet. */
function lastCommit(versionControl, projectDir) {
    return versionControl.ownCommit(projectDir) === undefined ? undefined : versionControl.recentCommits(projectDir, 1)[0];
}
/** Whether the project's last commit holds what setup wrote, told by the lock. */
export function setupCommitted(versionControl, projectDir) {
    const last = lastCommit(versionControl, projectDir);
    return last !== undefined && versionControl.heldAt(projectDir, last, [LOCK_PATH]).length > 0;
}
/** The files a git host starts a new project with. They hold no work of the project. */
const STARTER_FILE = /^(readme|license|licence)(\.\w+)?$|^\.git(ignore|attributes)$/i;
/** The first part of a file's place in the project: its top-level folder, or the file itself. */
function topOf(file) {
    return file.replace(/\/.*$/s, "");
}
/**
 * Whether the project held work of its own before the harness: its last commit holds more than a git host's starter
 * files, and not yet the lock, which the commit of the setup brings. So it is false again once the setup is committed.
 */
export function hadWork(versionControl, projectDir) {
    const last = lastCommit(versionControl, projectDir);
    if (last === undefined || setupCommitted(versionControl, projectDir)) {
        return false;
    }
    const tops = new Set(versionControl.projectFiles(projectDir).map(topOf));
    return versionControl.heldAt(projectDir, last, [...tops].filter((name) => !STARTER_FILE.test(name))).length > 0;
}
