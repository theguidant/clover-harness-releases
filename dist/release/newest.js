import { existsSync, readdirSync } from "node:fs";
import { dirname } from "node:path";
import { keptNode, keptProgram, releaseTag, versionDir } from "../invocation/place.js";
import { nodeVersionIn } from "../package.js";
import { gitIn } from "../version-control/git/repository.js";
import { OVER_NETWORK } from "../invocation/over-network.js";
/** A version as the harness numbers it: major, minor and patch. */
const VERSION = /^(\d+)\.(\d+)\.(\d+)$/;
/** A version's three numbers, or nothing for a name that is no version. */
function numbersOf(version) {
    const [, major, minor, patch] = VERSION.exec(version) ?? [];
    return major === undefined || minor === undefined || patch === undefined ? undefined : [Number(major), Number(minor), Number(patch)];
}
/** Whether one version comes after another, number by number. */
function after(one, other) {
    const difference = one.map((number, index) => number - (other[index] ?? 0)).find((part) => part !== 0);
    return difference !== undefined && difference > 0;
}
/** The versions named by a list of tags, as `git ls-remote --tags` writes it: an object, a tab, the tag's full name. */
function versionsIn(listed) {
    const tagOf = (version) => `refs/tags/${releaseTag(version)}`;
    return listed
        .split("\n")
        .map((line) => line.split("\t")[1] ?? "")
        .flatMap((name) => {
        const version = name.slice(tagOf("").length);
        return name.startsWith(tagOf("")) && numbersOf(version) !== undefined ? [version] : [];
    });
}
/** The newest of these names that are versions. */
function newestOf(names) {
    return names.reduce((best, name) => {
        const [mine, theirs] = [numbersOf(name), best === undefined ? undefined : numbersOf(best)];
        return mine !== undefined && (theirs === undefined || after(mine, theirs)) ? name : best;
    }, undefined);
}
/** The newest version on this machine that can run, when it is newer than the one that is running. */
export function newerOnMachine({ sharedDir, version }) {
    const versionsDir = dirname(versionDir(sharedDir, version));
    const kept = (existsSync(versionsDir) ? readdirSync(versionsDir) : []).flatMap((name) => {
        const program = keptProgram(sharedDir, name);
        const nodeVersion = numbersOf(name) !== undefined && existsSync(program) ? nodeVersionIn(versionDir(sharedDir, name)) : undefined;
        const node = nodeVersion === undefined ? undefined : keptNode(sharedDir, nodeVersion);
        return node !== undefined && existsSync(node) ? [{ version: name, program, node }] : [];
    });
    const newest = newestOf([version, ...kept.map((each) => each.version)]);
    return newest === version ? undefined : kept.find((each) => each.version === newest);
}
/**
 * The newest released version, by the release tags, or why it could not be looked up.
 * git is asked never to prompt, so a repository that wants a password fails at once.
 */
export function newestRelease(releases) {
    const listed = gitIn(".", [...OVER_NETWORK, "ls-remote", "--tags", "--refs", releases], { GIT_TERMINAL_PROMPT: "0" });
    if (!listed.ok) {
        return { newest: null, problem: `git could not list the releases at ${releases}: ${listed.out}` };
    }
    return { newest: newestOf(versionsIn(listed.out)) ?? null, problem: null };
}
