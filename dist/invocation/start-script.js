import { HARNESS_DIR, WRITTEN_BY } from "../files/project-files.js";
import { SHARED_FOLDER_VARIABLE } from "../files/shared-folder.js";
import { FETCH, fetchLines } from "./fetch.js";
import { BEFORE_DONE_WORD, CHECKS_COMMAND, PROPOSE_WORD, DONE_WORD, INSTALL_COMMAND, REPORT_WORD, RULES_COMMAND, SAMPLE_WORD, sayToStderr, SETUP_COMMAND, shellWord, SYNC_WORD, TASKS_COMMAND, TRY_WORD } from "./invocation.js";
import { inScript, notThere } from "./place.js";
export function indented(lines) {
    return lines.map((line) => `  ${line}`);
}
/**
 * A script that starts the harness program, and does something else when what it needs is missing. It needs nothing
 * but a shell, so it also runs on a machine and in a copy of a project that the harness program has not reached yet.
 */
export function startScript({ purpose, first, missing, start }) {
    return [
        "#!/bin/sh",
        WRITTEN_BY,
        ...purpose.map((line) => `# ${line}`),
        ...first,
        ...missing.flatMap(({ when, then }) => [`if ${when}; then`, ...indented(then), "fi"]),
        ...start,
        "",
    ].join("\n");
}
/**
 * The script that starts the harness for a project, relative to the project. It is committed with the project, so
 * every copy has it. A person starts the harness through it, and so do the checks at a commit.
 */
export const START_SCRIPT = `${HARNESS_DIR}/harness.sh`;
/** The harness as a command started in the project's folder. */
export const startCommand = `sh ${shellWord(START_SCRIPT)}`;
/** The setup command as a message names it to a person, who types it in the project's folder. */
/** How a checks file is printed for a project, how the one it has is tried, and how the user takes it in, as they are typed. */
export const SAMPLE_AS_TYPED = `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${SAMPLE_WORD}\``;
export const TRY_AS_TYPED = `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${TRY_WORD}\``;
/** How an agent says why it changed the checks file, for the user who accepts the change on the dashboard (TASK-131). */
export const PROPOSE_AS_TYPED = `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${PROPOSE_WORD} "<why>"\``;
export const SETUP_AS_TYPED = `\`sh ${START_SCRIPT} ${SETUP_COMMAND}\``;
/** The command that adds the user's rules for every project that this project lacks, as an agent types it (TASK-99). */
export const RULES_SYNC_AS_TYPED = `\`sh ${START_SCRIPT} ${RULES_COMMAND} ${SYNC_WORD}\``;
/** The command that shows the setup mode, as a message names it. */
export const SETUP_MODE_AS_TYPED = `\`sh ${START_SCRIPT} setup-mode\``;
/** The checks report as a message names it, typed in the project's folder. */
export const CHECKS_REPORT_AS_TYPED = `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${REPORT_WORD}\``;
/** The command that marks a task of the user done, as a message names it. */
export const finishTaskAsTyped = (task) => `\`sh ${START_SCRIPT} ${TASKS_COMMAND} ${DONE_WORD} ${task}\``;
/** The variable the script keeps the project's folder in. */
const PROJECT_VARIABLE = "harness_project";
/**
 * Lines that set a variable to a folder found from the script's own, wherever the script is started from: that
 * folder itself, or the one above it. They use the shell alone and no other program.
 */
export function folderFromScript(variable, step) {
    return [
        'case "$0" in',
        `  */*) ${variable}=\${0%/*} ;;`,
        `  *) ${variable}=. ;;`,
        "esac",
        `${variable}=$(CDPATH= cd -- "$${variable}${step}" && pwd)`,
    ];
}
/** Lines that set the variable to the project's folder: the folder above the script's own. */
const PROJECT_LINES = folderFromScript(PROJECT_VARIABLE, "/..");
const CANNOT_RUN = "Clover Harness cannot run:";
/** Lines that say one sentence to whoever started the script and end it as a failure. The words after the text are added to it. */
export function refuse(text, ...added) {
    return [sayToStderr(text, ...added), "exit 1"];
}
/**
 * The script that starts the harness program a project is set up with. A version that is not on the machine is
 * fetched first, with the Node it runs on, when the place names where from. What cannot be put right is said in one
 * sentence, and nothing is started, so whoever called it reads what is wrong and no stack trace.
 */
export function harnessScript(place) {
    const ownProject = place.kind === "project";
    const found = inScript(place, `"$${PROJECT_VARIABLE}"`);
    const { first, node, program, missing } = found;
    const fetch = fetchLines(place, found, CANNOT_RUN);
    const refusals = {
        node: refuse(`${CANNOT_RUN} no node program is on the PATH. Install Node.js, then try again.`),
        program: ownProject
            ? refuse(`${CANNOT_RUN} ${notThere(place)}. Run ${INSTALL_COMMAND} in the project's folder, then try again.`)
            : (fetch === undefined ? refuse(`${CANNOT_RUN} ${notThere(place)}. It is looked for in`, `"$${SHARED_FOLDER_VARIABLE}"`) : [`${FETCH} || exit 1`]),
    };
    return startScript({
        purpose: [
            "Starts the harness program this project is set up with, from whatever folder it is called: for a person, for the",
            ...(fetch === undefined
                ? [
                    "checks at a commit and for a command an agent is given. While the program or the Node that runs it is missing it",
                    "says so in one sentence and starts nothing.",
                ]
                : [
                    "checks at a commit and for a command an agent is given. A version that is not on this machine is fetched first,",
                    "once, with the Node it runs on. When that cannot be done it says so in one sentence and starts nothing.",
                ]),
        ],
        first: [...(ownProject ? PROJECT_LINES : []), ...first, ...(fetch ?? [])],
        missing: missing.map(({ what, when }) => ({ when, then: refusals[what] })),
        start: [`exec ${node} ${program} "$@"`],
    });
}
/** How an agent runs the checks that wait until a task is about to be marked Done. */
export function beforeDoneAsTyped(task) {
    return `\`sh ${START_SCRIPT} ${CHECKS_COMMAND} ${BEFORE_DONE_WORD} ${task}\``;
}
