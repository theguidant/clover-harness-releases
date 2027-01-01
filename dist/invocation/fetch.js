import { EARLIER_NAME } from "../earlier-names.js";
import { SHARED_FOLDER_VARIABLE } from "../files/shared-folder.js";
import { sayToStderr, shellLiteral, shellWord } from "./invocation.js";
import { NODE_STARTER, notThere } from "./place.js";
import { sshSetting } from "./ssh-setting.js";
import { OVER_NETWORK } from "./over-network.js";
/** The name of the script's function that fetches what is missing. When it cannot, it says one sentence and gives 1. */
export const FETCH = "harness_fetch";
function indented(lines) {
    return lines.map((line) => `  ${line}`);
}
function isKept(found) {
    return found.versionDir !== undefined;
}
/** The shared folder as a script reads it. */
const SHARED = `"$${SHARED_FOLDER_VARIABLE}"`;
/**
 * Lines that take over the shared folder under its earlier name, before anything is put in the new one. A link stays
 * behind under the earlier name, so projects still on an earlier version find their program and their tools.
 */
export function earlierFolderLines(failed) {
    const earlier = '"$harness_earlier"';
    return [
        `harness_earlier="\${${SHARED_FOLDER_VARIABLE}%/*}"/${EARLIER_NAME}`,
        `if [ ! -e ${SHARED} ] && [ -d ${earlier} ] && [ ! -L ${earlier} ]; then`,
        ...indented([
            `if ! { mv ${earlier} ${SHARED} && ln -s "\${${SHARED_FOLDER_VARIABLE}##*/}" ${earlier}; }; then`,
            ...indented(failed("the folder it keeps on this machine could not get its new name. What went wrong is said above. Put that right, then try again. It is", earlier)),
            "fi",
        ]),
        "fi",
    ];
}
/**
 * Lines that stop on a folder at a version's place that holds no program. A whole folder is moved to that place in
 * one step, so such a folder was not put there by the harness. It is left as it is, and named.
 */
export function partOnlyLines(version, { versionDir, program }, failed) {
    return [
        `if [ -d ${versionDir} ] && [ ! -f ${program} ]; then`,
        ...indented(failed(`version ${version} is on this machine in part only: its folder holds no program. Remove that folder, then try again. It is`, versionDir)),
        "fi",
    ];
}
/**
 * Lines that fetch the Node a version runs on when it is not on the machine, by the script the version carries.
 * Whatever the fetch prints goes to the error output.
 */
export function nodeLines({ node, versionDir }, failed) {
    return [
        `if [ ! -x ${node} ]; then`,
        ...indented([
            sayToStderr("Fetching the Node Clover Harness runs on. This happens once on a machine and can take a few minutes."),
            `if ! sh ${versionDir}/${shellWord(NODE_STARTER)} ${SHARED} >&2; then`,
            ...indented(failed("the Node it runs on could not be fetched. What went wrong is said above. Put that right, then try again.")),
            "fi",
        ]),
        "fi",
    ];
}
/** Lines that stop when the program or its Node is still not at its place after it was put there. */
export function stillMissingLines(place, { missing }, failed) {
    return missing.flatMap(({ when }) => [
        `if ${when}; then`,
        ...indented(failed(`${notThere(place)}, also after it was fetched. It is looked for in`, SHARED)),
        "fi",
    ]);
}
/**
 * The lines of a function that fetches a version of the harness and the Node it runs on, for the script of a project
 * whose place names a release; nothing for any other place. What is there already is not fetched again.
 *
 * The version is cloned by git at its tag into a folder beside its place, with the sign-in git already has. It is
 * used only when the tag is at the commit the project was set up with, and then moved to its place in one step, so
 * another run finds either nothing or the whole folder. The Node is fetched by the script the version carries.
 * Whatever the fetch prints goes to the error output, so what the program prints stays its own.
 */
export function fetchLines(place, found, cannotRun) {
    if (place.kind !== "shared" || place.release === undefined || !isKept(found)) {
        return undefined;
    }
    const { source, tag, commit } = place.release;
    const { program, versionDir } = found;
    const part = '"$harness_part"';
    const failed = (text, ...added) => [sayToStderr(`${cannotRun} ${text}`, ...added), "return 1"];
    const clone = `git ${OVER_NETWORK.join(" ")} -c advice.detachedHead=false clone --quiet --depth 1 --branch ${shellLiteral(tag)} -- ${shellLiteral(source)} ${part}`;
    const notFetched = failed(`version ${place.version} could not be fetched from ${source}. What git said is above. Check the network connection and that git may read that repository, then try again.`);
    // A machine with an SSH key and no other sign-in is refused at an HTTPS address. One setting of git puts that right.
    const ssh = sshSetting(source);
    const forSshKeys = ssh === undefined
        ? []
        : [sayToStderr(`On a machine that signs in to ${ssh.host} with an SSH key only, run this once, then try again: ${ssh.command}`)];
    const fetchVersion = [
        "if ! command -v git >/dev/null 2>&1; then",
        ...indented(failed(`version ${place.version} is not on this machine, and no git program is on the PATH to fetch it with. Install git, then try again.`)),
        "fi",
        sayToStderr(`Fetching version ${place.version} of Clover Harness. This happens once on a machine.`),
        `harness_part=${versionDir}.$$.part`,
        "# A run that was stopped leaves its folder behind. One under this run's own number is in the way, and is taken away.",
        `rm -rf ${part}`,
        "# git may ask for a sign-in only when a terminal is there to answer in.",
        "harness_ask=0",
        "if [ -t 0 ] || [ -t 2 ]; then harness_ask=1; fi",
        "# In one of git's hooks, git's own variables would point the fetch at the project's repository. They are dropped.",
        `if ! (unset $(git rev-parse --local-env-vars); GIT_TERMINAL_PROMPT=$harness_ask ${clone}) >&2; then`,
        ...indented([...notFetched.slice(0, -1), ...forSshKeys, ...notFetched.slice(-1)]),
        "fi",
        `if [ "$(git --git-dir=${part}/.git rev-parse HEAD)" != ${shellLiteral(commit)} ]; then`,
        ...indented([
            `rm -rf ${part}`,
            ...failed(`the tag ${tag} at ${source} is not at the commit this project was set up with, so what it holds is not used. Tell whoever looks after the harness.`),
        ]),
        "fi",
        "# The move puts the whole folder at its place in one step. When another run was first, this run's folder stays",
        "# where it is or lands inside the other's, and is taken away.",
        `mv ${part} ${versionDir} 2>/dev/null`,
        `rm -rf ${part} ${versionDir}/"\${harness_part##*/}"`,
    ];
    return [
        `${FETCH}() {`,
        ...indented([
            ...earlierFolderLines(failed),
            "# A fetch moves a whole folder to its place, so a folder that holds no program was not put there by one.",
            "# It is left as it is, and named.",
            ...partOnlyLines(place.version, found, failed),
            `if [ ! -f ${program} ]; then`,
            ...indented(fetchVersion),
            "fi",
            ...nodeLines(found, failed),
            ...stillMissingLines(place, found, failed),
        ]),
        "}",
    ];
}
