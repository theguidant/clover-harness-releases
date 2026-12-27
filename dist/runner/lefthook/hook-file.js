import { accessSync, constants } from "node:fs";
import { CHECK_UNREACHED_COMMAND, gitHookArguments, HOME_OPTION, MOMENT_OPTION, sayToStderr, shellWord } from "../../invocation/invocation.js";
import { GIT_HOOKS } from "./config.js";
import { refuse, START_SCRIPT, startCommand, startScript } from "../../invocation/start-script.js";
/** A hook file may be run by its owner, its group and everyone, as git's own sample hooks may. */
export const RUNNABLE = 0o755;
/**
 * The file beside git's hooks that lets a commit through where the start script is not there yet (decision-164). It names
 * the folder that has the harness, whose checks that run anywhere look at such a commit first.
 */
export const LETS_THROUGH = "clover-harness-setup-mode";
/**
 * The hook file setup writes for one git hook. git runs it in the top folder of the work tree, so it starts the
 * project's start script by its path from there, and that script starts the harness program. The file names no version
 * and no place of the program, so it stays right when the project moves to another version of the harness: git's
 * hooks are in no clone, and each copy of a project would else need setup again after every such move.
 * When the start script is not there, as on a branch from before the harness, it says so in one sentence and refuses.
 * While the project is being brought in line with the harness, it hands a commit there to the harness of the folder that
 * has it, and only warns when that one is gone.
 */
export function hookText(hookName) {
    const noStart = `[ ! -f ${shellWord(START_SCRIPT)} ]`;
    const unchecked = "Clover Harness did not check this: the branch does not have the harness yet. Merge the branch that has it into this one. " +
        "Once the project's setup mode ends, commits here are refused until then.";
    const marker = `"$(dirname "$0")/${LETS_THROUGH}"`;
    const home = `"$harness_home"/${shellWord(START_SCRIPT)}`;
    // Only a commit has files to look at. The checks say themselves how far they looked.
    const looked = hookName === GIT_HOOKS.get("at-commit") ? [`harness_home=$(cat ${marker})`, `if [ -f ${home} ]; then`, `  exec sh ${home} ${CHECK_UNREACHED_COMMAND} --${MOMENT_OPTION} at-commit --${HOME_OPTION} "$harness_home"`, "fi"] : [];
    const noScript = `Clover Harness cannot check this commit: its start script ${START_SCRIPT} is not in this folder. ` +
        "Run the harness's setup for this project, then commit again.";
    return startScript({
        purpose: [],
        first: [],
        missing: [
            { when: `${noStart} && [ -f ${marker} ]`, then: [...looked, sayToStderr(unchecked), "exit 0"] },
            { when: noStart, then: refuse(noScript) },
        ],
        start: [`exec ${startCommand} ${gitHookArguments(hookName)} "$@"`],
    });
}
/**
 * Whether the system lets this file be run. git skips a hook file that may not be run.
 * Node answers this question by throwing, so that is the answer here and no failure.
 * Where files carry no such mark, as on Windows, Node says yes for every file that is there.
 */
export function mayBeRun(file) {
    try {
        accessSync(file, constants.X_OK);
        return true;
    }
    catch {
        return false;
    }
}
