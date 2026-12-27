import { join } from "node:path";
import { SHARED_FOLDER_LINES, SHARED_FOLDER_VARIABLE } from "../files/shared-folder.js";
import { shellWord } from "./invocation.js";
/** The branch the released versions are on, in the harness's own repository: the built program only, one commit a version. */
export const RELEASES_BRANCH = "releases";
/** The tag of a version's source, as `npm version` cuts it. */
export function sourceTag(version) {
    return `v${version}`;
}
/** The tag of a version as it is released, built. The source of the same version has a tag of its own beside it. */
export function releaseTag(version) {
    return `release/${sourceTag(version)}`;
}
/** The folder under the shared folder that holds one folder per version of the harness. */
const VERSIONS = "harness";
/** The program inside the folder of a version: the same place as in the harness's own package. */
export const PROGRAM = "dist/cli.js";
/** The folder one version of the harness is kept in on a machine. */
export function versionDir(sharedDir, version) {
    return join(sharedDir, VERSIONS, version);
}
/** The program of one version as it is kept on a machine. */
export function keptProgram(sharedDir, version) {
    return join(versionDir(sharedDir, version), ...PROGRAM.split("/"));
}
/** The folder under the shared folder where the harness's tool installer keeps what it installs. */
export const TOOLS_DATA = "data";
/** Node inside the shared folder, by its version: where the tool installer (mise) puts a tool it installs. */
function nodeUnderShared(version) {
    return `${TOOLS_DATA}/installs/node/${version}/bin/node`;
}
/** The Node of one version as the harness keeps it on a machine for itself. */
export function keptNode(sharedDir, version) {
    return join(sharedDir, ...nodeUnderShared(version).split("/"));
}
/** The folder inside a version's program folder that holds the scripts which fetch what the version runs on. */
export const STARTERS_DIR = "starters";
/** The script in a version's program folder that puts the harness's own Node on a machine. It is handed the shared folder. */
export const NODE_STARTER = `${STARTERS_DIR}/node.sh`;
/** The lines by which a script finds a version in the shared folder, with the harness's own Node. */
export function keptInScript(place) {
    // The harness's own Node and no other: a project's Node, or none, changes nothing for the harness.
    const shared = `"$${SHARED_FOLDER_VARIABLE}"`;
    const node = `${shared}/${shellWord(nodeUnderShared(place.node))}`;
    const versionsDir = `${shared}/${shellWord(VERSIONS)}`;
    const versionDir = `${shared}/${shellWord(`${VERSIONS}/${place.version}`)}`;
    const program = `${shared}/${shellWord(`${VERSIONS}/${place.version}/${PROGRAM}`)}`;
    // Node is part of what a version needs on a machine, so its absence is the version's absence.
    const missing = [{ what: "program", when: `[ ! -x ${node} ] || [ ! -f ${program} ]` }];
    return { first: SHARED_FOLDER_LINES, node, program, missing, versionDir, versionsDir };
}
/**
 * The lines by which a script finds the program at a place. `projectDir` is the project's folder as the script reads
 * it; a script that runs in that folder gives none.
 */
export function inScript(place, projectDir) {
    if (place.kind === "shared") {
        return keptInScript(place);
    }
    // The harness's own repository is built with the node on the PATH, and runs on it.
    const path = shellWord(place.path);
    const program = projectDir === undefined ? path : `${projectDir}/${path}`;
    const missing = [
        { what: "node", when: "! command -v node >/dev/null 2>&1" },
        { what: "program", when: `[ ! -f ${program} ]` },
    ];
    return { first: [], node: "node", program, missing };
}
/** What is missing when the program, or the harness's own Node, is not at its place, as the middle of a sentence. */
export function notThere(place) {
    return place.kind === "shared"
        ? `version ${place.version} of its program, or the Node that runs it, is not on this machine`
        : `its program ${place.path} is not there`;
}
