import { Unusable } from "../errors.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
/** Why the tool may not run in a project: its files there are of an earlier version. Nothing when they are not. */
export function outdated(workState, projectDir) {
    return workState.filesOutdated(projectDir)
        ? new Unusable(`The files ${workState.label} keeps in this project`, `are of an earlier version. Run ${SETUP_AS_TYPED} to bring them to the present one, then commit them.`)
        : undefined;
}
/**
 * Refuses files of an earlier version. The tool may bring such files to its own version with any command, also one that only
 * reads, and then nothing says that they changed. Only setup does that, and says so. Whatever runs the tool in a project
 * asks this first.
 */
export function mustBePresent(workState, projectDir) {
    const problem = outdated(workState, projectDir);
    if (problem !== undefined) {
        throw problem;
    }
}
