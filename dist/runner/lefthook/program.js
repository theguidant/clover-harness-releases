import { endingOf, withoutVariablesOf } from "../../tools/run.js";
import { GIT_HOOKS } from "./config.js";
/** lefthook (the program that runs the checks at a commit) by its name on the harness's tool list. */
const LEFTHOOK = "lefthook";
/** lefthook's own variables. By them a person's environment could hand lefthook another file, or skip the checks. */
const OWN_PREFIX = "LEFTHOOK";
/** The checks of a commit take seconds. Far past this, one of them is stuck. */
const TIME_LIMIT_MS = 10 * 60_000;
/**
 * Starts lefthook from the tool source on one git hook the harness installs, in the project folder, with git's
 * arguments and git's environment, so each check reads the index git named. lefthook's own variables are left out.
 */
export function startHook(run, { hookName, args, projectDir, env, tools }) {
    if (![...GIT_HOOKS.values()].includes(hookName)) {
        throw new Error(`The harness installs no git hook "${hookName}".`);
    }
    const program = tools.programOf(LEFTHOOK);
    const ran = run(program, ["run", hookName, ...args], withoutVariablesOf(env, OWN_PREFIX), TIME_LIMIT_MS, projectDir);
    if (ran.status === null) {
        return { stdout: ran.stdout, stderr: `${ran.stderr}${LEFTHOOK} ${endingOf(ran)}.\n`, exitCode: 1 };
    }
    return { stdout: ran.stdout, stderr: ran.stderr, exitCode: ran.status };
}
