import { atEveryToolCall, canBlockAt } from "../contracts/moment.js";
import { HARNESS_DIR } from "../files/project-files.js";
import { noNode, notInstalled } from "../verify/not-right.js";
import { hookArguments, MOMENT_ARGUMENT, sayToStderr, shellLiteral } from "../invocation/invocation.js";
import { inScript } from "../invocation/place.js";
import { indented, startScript } from "../invocation/start-script.js";
/**
 * The two ways an agent's hook entry uses its script. Run: start the harness program for the hook.
 * Guard: an entry of its own on the agent's tools that change a file, which refuses while the program cannot be started
 * and does nothing while it can, because the program's own checks then do the refusing.
 */
export const RUN = "run";
export const GUARD = "guard";
/** The moment the guard entry is for: before the agent acts. */
export const GUARDED = "before-action";
/** The name of the script's function that answers when the program cannot be started. Its first argument is what is missing. */
const MISSING = "harness_missing";
/**
 * What the function goes by, among its own arguments: what is missing, then the hook entry's arguments, which are
 * the mode and after it the harness program's own.
 */
const CASE_OF = `"${caseKey("$1", "$2", `$${String(2 + MOMENT_ARGUMENT)}`)}"`;
/** The key of one case, written the same way where the function reads it from its arguments and where a case is named. */
function caseKey(what, mode, moment) {
    return `${what} ${mode} ${moment}`;
}
/** Where the script that starts the harness for an agent's hooks is kept, relative to the project. It is committed with the project. */
export function hookScriptPath(agentId) {
    return `${HARNESS_DIR}/hooks/${agentId}.sh`;
}
/**
 * What a hook answers at a moment while the program cannot be started. The agent is told where it takes text.
 * Where it could be stopped it is let through instead, so it can install the harness, with the line for the user
 * only where that does not come at every tool call. The guard entry does the one refusing.
 */
function whenMissing(moment, { text, forUser }) {
    if (atEveryToolCall(moment)) {
        return { kind: "allow" };
    }
    return canBlockAt(moment) ? { kind: "allow", forUser } : { kind: "add-text", text, forUser };
}
/** The lines that print an answer in the agent's own terms and end the script as that answer ends. None for an answer without a word. */
function sayAndEnd({ stdout, stderr, exitCode }) {
    if (stdout === "" && stderr === "" && exitCode === 0) {
        return [];
    }
    return [
        ...(stdout === "" ? [] : [`printf '%s\\n' ${shellLiteral(stdout)}`]),
        ...(stderr === "" ? [] : [sayToStderr(stderr)]),
        `exit ${String(exitCode)}`,
    ];
}
/**
 * The script an agent's hook entries start. With the program there it hands the hook over to it. Without it, the
 * agent hears so in its own terms: each answer is worked out here, when setup runs, and written into the script.
 */
export function hookScript({ agentLabel, adapter, moments, place, projectDir }) {
    const { first, node, program, missing } = inScript(place, projectDir);
    const told = { node: noNode(), program: notInstalled(place) };
    const cases = missing.flatMap(({ what }) => {
        const refusal = { kind: "block", message: told[what].text, forUser: told[what].forUser };
        const answers = [
            ...moments.map((moment) => [RUN, moment, whenMissing(moment, told[what])]),
            ...(moments.includes(GUARDED) ? [[GUARD, GUARDED, refusal]] : []),
        ];
        return answers.flatMap(([mode, moment, answer]) => {
            const lines = sayAndEnd(adapter.fromAnswer(moment, answer));
            return lines.length === 0 ? [] : [`${shellLiteral(caseKey(what, mode, moment))})`, ...indented(lines), "  ;;"];
        });
    });
    return startScript({
        purpose: [
            `Starts the harness program for a hook of ${agentLabel}. While the program or the Node that runs it is missing, as on`,
            "a machine the harness has not reached yet, it tells the agent so and refuses a change to a file.",
        ],
        first: [...first, `${MISSING}() {`, `  case ${CASE_OF} in`, ...indented(indented(cases)), "  esac", "  exit 0", "}"],
        missing: missing.map(({ what, when }) => ({ when, then: [`${MISSING} ${what} "$@"`] })),
        start: [`[ "$1" = ${RUN} ] || exit 0`, "shift", `exec ${node} ${program} "$@"`],
    });
}
/** The command of an agent's hook entry. Its arguments after the mode are the harness program's own, so they still mark the entry as ours. */
export function scriptCommand({ script, mode, moment, agentId, projectDir }) {
    return `sh ${script} ${mode} ${hookArguments(moment, agentId, projectDir)}`;
}
