import { EARLIER_COMMAND_MARK } from "../earlier-names.js";
import { earlierFolderLines, nodeLines, partOnlyLines, stillMissingLines } from "./fetch.js";
import { APP_COMMAND, DASHBOARD_COMMAND, PROJECTS_COMMAND, sayToStderr, SETUP_COMMAND, shellLiteral, UPDATE_WORD } from "./invocation.js";
import { keptInScript, notThere, RELEASES_BRANCH } from "./place.js";
import { OVER_NETWORK } from "./over-network.js";
import { folderFromScript, indented, refuse } from "./start-script.js";
/** The script in the folder of a release that adds its version of the harness to a project. */
export const ADD_SCRIPT = "add.sh";
const CANNOT_ADD = "Clover Harness cannot be added:";
/** The variable the script keeps its own folder in: a clone of the harness's releases. */
const COPY_VARIABLE = "harness_copy";
/** The variable it keeps that folder in as the file system names it, whatever links lead to it. */
const REAL_VARIABLE = "harness_real";
/** The variable it keeps the folder in that the clone is put in on its way to its place. */
const PART_VARIABLE = "harness_part";
/** The command on a person's machine that adds the newest release to a project (decision-98 point 2) and opens the dashboard. */
export const COMMAND_NAME = "harness";
/** The word after the command that adds the harness. */
const ADD_WORD = "add";
/** Handed to the add script, it puts the version on the machine and has it update every project on the machine's list. */
const EVERY_PROJECT = "--every-project";
/** What the harness command of 0.27.0 and before handed on for its update. A newer script takes it as the update it is now. */
const EARLIER_UPDATE = "--machine-only";
/** The second line of the command, by which the add script knows the command as the harness's own and replaces it. */
const COMMAND_MARK = "# Clover Harness's command, put here by its add script, which replaces it on each run.";
/** The variables the script keeps the command's folder and file in, and a line it reads from a file there. */
const BIN_VARIABLE = "harness_bin";
const COMMAND_VARIABLE = "harness_command";
const LINE_VARIABLE = "harness_line";
/**
 * The command a person runs as `harness add` in a project's folder: it fetches the newest release and runs its add
 * script there, with the words given after `add`. For what serves every project it starts the version that put it here,
 * which is the newest one added to the machine. Any other word gets the lines that say how it is used.
 */
export function harnessCommand(releases, place) {
    const { first, node, program, missing } = keptInScript(place);
    return [
        "#!/bin/sh",
        COMMAND_MARK,
        `# ${COMMAND_NAME} ${ADD_WORD}, in the folder of a project: adds the newest release of Clover Harness to it.`,
        `# ${COMMAND_NAME} ${UPDATE_WORD}, in any folder: puts the newest release on this machine, for the dashboard and the app, and in every project on it.`,
        `# ${COMMAND_NAME} ${DASHBOARD_COMMAND} and ${COMMAND_NAME} ${APP_COMMAND}, in any folder: open the dashboard in the browser, or as an app.`,
        'case "${1:-}" in',
        `  ${ADD_WORD})`,
        "    shift",
        `    ${addCommand(releases, '"$@"')}`,
        "    ;;",
        `  ${UPDATE_WORD})`,
        `    ${updateCommand(releases)}`,
        "    ;;",
        `  ${DASHBOARD_COMMAND} | ${APP_COMMAND})`,
        ...indented(indented([
            ...first,
            ...missing.flatMap(({ when }) => [
                `if ${when}; then`,
                ...indented(refuse(`Clover Harness cannot run: ${notThere(place)}. Run ${COMMAND_NAME} ${UPDATE_WORD}, then try again.`)),
                "fi",
            ]),
            `exec ${node} ${program} "$@"`,
        ])),
        "    ;;",
        "  *)",
        ...indented(indented([
            "Usage:",
            `  ${COMMAND_NAME} ${ADD_WORD}        adds the newest release of Clover Harness to the project in this folder`,
            `  ${COMMAND_NAME} ${UPDATE_WORD}     puts the newest release on this machine, for the dashboard and the app, and in every project on it`,
            `  ${COMMAND_NAME} ${DASHBOARD_COMMAND}  opens the dashboard of every project in the browser`,
            `  ${COMMAND_NAME} ${APP_COMMAND}        puts the dashboard's app in /Applications and opens it`,
        ].map((line) => sayToStderr(line)))),
        "    exit 2",
        "    ;;",
        "esac",
        "",
    ].join("\n");
}
/**
 * The lines that put the harness command in the folder for a user's commands, ${XDG_BIN_HOME:-$HOME/.local/bin} as uv
 * and pipx use it. A command there that is not the harness's is left alone. The person's shell settings are never
 * edited: when the folder is not on the PATH, the lines say what to add. Nothing here stops the harness being added.
 */
function commandLines(releases, place) {
    const bin = `"$${BIN_VARIABLE}"`;
    const command = `"$${COMMAND_VARIABLE}"`;
    const part = `"$${COMMAND_VARIABLE}.$$"`;
    const isMark = (mark) => `[ "$${LINE_VARIABLE}" = ${shellLiteral(mark)} ]`;
    const notPut = `So \`${COMMAND_NAME} ${ADD_WORD}\` is not on this machine; the line in the README of the harness's releases still adds the harness.`;
    return [
        'case "${XDG_BIN_HOME:-}" in',
        `  /*) ${BIN_VARIABLE}=$XDG_BIN_HOME ;;`,
        `  *) ${BIN_VARIABLE}=\${HOME:+$HOME/.local/bin} ;;`,
        "esac",
        `${COMMAND_VARIABLE}=${bin}/${COMMAND_NAME}`,
        `if [ -z ${bin} ]; then`,
        ...indented([sayToStderr(`The ${COMMAND_NAME} command is not put on this machine: no folder is known for it, as HOME is not set. ${notPut}`)]),
        `elif [ -e ${command} ] && ! { IFS= read -r ${LINE_VARIABLE} && IFS= read -r ${LINE_VARIABLE} && { ${isMark(COMMAND_MARK)} || ${isMark(EARLIER_COMMAND_MARK)}; }; } < ${command}; then`,
        ...indented([sayToStderr(`A program named ${COMMAND_NAME} that is not Clover Harness's is in the way, and is left as it is. ${notPut} It is`, command)]),
        `elif ! { mkdir -p ${bin} && printf '%s' ${shellLiteral(harnessCommand(releases, place))} > ${part} && chmod 755 ${part} && mv -f ${part} ${command}; }; then`,
        ...indented([`rm -f ${part}`, sayToStderr(`The ${COMMAND_NAME} command could not be put on this machine. What went wrong is said above. ${notPut} Its place is`, command)]),
        "else",
        ...indented([
            'case ":$PATH:" in',
            `  *:${bin}:*) ;;`,
            "  *)",
            ...indented(indented([
                sayToStderr(`To run \`${COMMAND_NAME} ${ADD_WORD}\` in any project, add the folder of the ${COMMAND_NAME} command to your PATH, with a line such as this one in your shell's settings:`),
                `printf '    export PATH="%s:$PATH"\\n' ${bin} >&2`,
            ])),
            "    ;;",
            "esac",
        ]),
        "fi",
    ];
}
/** A folder as the file system names it, whatever links lead to it, for a script to compare two folders by. */
function real(folder) {
    return `$(CDPATH= cd -- ${folder} && pwd -P)`;
}
/**
 * The script that adds one version of the harness to a project. A person runs it from a clone of the harness's
 * releases, in the project's folder. It puts the clone at the version's place in the shared folder of the user,
 * fetches the Node the version runs on, and starts the version's setup in the project. What is on the machine already
 * is left as it is, so the same script sets up a second project and moves a project from an earlier version.
 *
 * The clone is kept whole, with git's own folder: setup reads from it the commit another machine fetches. It is first
 * moved to a folder beside its place, which copies it when it comes from another disk, and from there to its place
 * in one step. So a move that was stopped leaves no folder at the place that holds a program and not the rest.
 */
export function addScript(version, node, releases) {
    const place = { kind: "shared", version, node };
    const found = keptInScript(place);
    const copy = `"$${COPY_VARIABLE}"`;
    const realCopy = `"$${REAL_VARIABLE}"`;
    const part = `"$${PART_VARIABLE}"`;
    const failed = (text, ...added) => refuse(`${CANNOT_ADD} ${text}`, ...added);
    return [
        "#!/bin/sh",
        `# Adds version ${version} of Clover Harness to the project in whose folder it is run. It moves the folder it is`,
        "# in to the version's place on this machine, fetches the Node the harness runs on, and starts the harness's setup.",
        "# What is on the machine already is left as it is. It is part of a release: a change to it is made in the harness.",
        ...folderFromScript(COPY_VARIABLE, ""),
        "# A folder that cannot be entered was named by the shell on the line above.",
        `[ -n ${copy} ] || exit 1`,
        `${REAL_VARIABLE}=${real(copy)}`,
        "# It sets up the folder it is run in, and that folder is about to be moved when it is the clone.",
        'case "$(pwd -P)"/ in',
        `  ${realCopy}/*)`,
        ...indented(indented(failed("it is run inside the folder this script is in, and it sets up the project in whose folder it is run. Go to the project's folder, then run it from there. The script is in", copy))),
        "    ;;",
        "esac",
        "# With no home folder known, the harness's folder would be made at the root of the disk.",
        'case "${XDG_DATA_HOME:-}" in',
        "  /*) ;;",
        "  *)",
        '    if [ -z "${HOME:-}" ]; then',
        ...indented(indented(indented(failed("no home folder is known to keep the harness in: HOME is not set. Set it, then try again.")))),
        "    fi",
        "    ;;",
        "esac",
        ...found.first,
        `if [ ! -e ${copy}/.git ]; then`,
        ...indented(failed("the folder this script is in is no git clone of the harness's releases, so a project set up from it could not fetch the harness on another machine. Use the line in the README of the harness's releases. The folder is", copy)),
        "fi",
        ...earlierFolderLines(failed),
        ...partOnlyLines(version, found, failed),
        `if [ ! -f ${found.program} ]; then`,
        ...indented([
            `${PART_VARIABLE}=${found.versionDir}.$$.part`,
            "# A run that was stopped leaves its folder behind. One under this run's own number is in the way, and is taken away.",
            `rm -rf ${part}`,
            `if ! mkdir -p ${found.versionsDir} || ! mv ${copy} ${part} || ! mv ${part} ${found.versionDir}; then`,
            ...indented(failed(`version ${version} could not be put at its place on this machine. What went wrong is said above. Its place is`, found.versionDir)),
            "fi",
            sayToStderr(`Version ${version} of Clover Harness is on this machine now.`),
        ]),
        `elif [ ${realCopy} != "${real(found.versionDir)}" ]; then`,
        ...indented([
            sayToStderr(`Version ${version} of Clover Harness is on this machine already.`),
        ]),
        "fi",
        ...nodeLines(found, failed),
        ...stillMissingLines(place, found, failed),
        ...commandLines(releases, place),
        `case "\${1:-}" in`,
        `  ${EVERY_PROJECT} | ${EARLIER_UPDATE})`,
        `    exec ${found.node} ${found.program} ${PROJECTS_COMMAND} ${UPDATE_WORD}`,
        "    ;;",
        "esac",
        `exec ${found.node} ${found.program} ${SETUP_COMMAND} "$@"`,
        "",
    ].join("\n");
}
/** Clones the newest release into a new folder of its own, runs the script above from there with these words after it, and removes the folder. */
function fromNewest(releases, words) {
    return `(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && git ${OVER_NETWORK.join(" ")} clone --quiet --depth 1 --branch ${RELEASES_BRANCH} -- ${shellLiteral(releases)} "$d"/harness && sh "$d"/harness/${ADD_SCRIPT}${words === "" ? "" : ` ${words}`})`;
}
/**
 * The one line a person copies to add the harness to a project, run in the project's folder. It is one group of
 * commands, so it leaves no variable behind in the shell it is typed in, and removes the folder it made when it ends. In a
 * script it can hand on words for setup, as the shell reads them.
 */
export function addCommand(releases, words = "") {
    return fromNewest(releases, words);
}
/** The line that puts the newest release on the machine, with the person's command for it, and runs its setup in every project on the machine's list. */
export function updateCommand(releases) {
    return fromNewest(releases, EVERY_PROJECT);
}
