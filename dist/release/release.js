import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import * as z from "zod";
import { readJson, writeJson, writeText } from "../files/json.js";
import { changedPaths } from "../version-control/git/changed.js";
import { commitAt, gitIn, must } from "../version-control/git/repository.js";
import { OVER_NETWORK } from "../invocation/over-network.js";
import { ADD_SCRIPT, addScript } from "../invocation/add-script.js";
import { NODE_STARTER, RELEASES_BRANCH, releaseTag, sourceTag } from "../invocation/place.js";
import { MISE_STARTER, nodeStarter } from "../tools/node-starter.js";
import { README, readme } from "./readme.js";
import { holdsPackage } from "../plan/plan.js";
import { knownProjects } from "../projects/projects.js";
const PACKAGE_FILE = "package.json";
const LIBRARIES = "node_modules";
const Needs = z.record(z.string(), z.string()).default({});
/** What a release reads from the harness's package file: what the package holds, and the libraries the program needs to run. */
const PackageFile = z.object({
    version: z.string().min(1),
    config: z.object({ releases: z.string().min(1) }),
    files: z.array(z.string().min(1)),
    dependencies: Needs,
});
const LibraryFile = z.object({ version: z.string().min(1), dependencies: Needs });
/** The fields of the package file that build the harness from its source, which a release does not hold. An install from a release would run them. */
const TO_BUILD_IT = new Set(["scripts", "devDependencies"]);
function needed(path) {
    if (!existsSync(path)) {
        throw new Error(`A release needs ${path}, and it is not there. Run npm run build at the top of the repository.`);
    }
    return path;
}
/**
 * The folder of a library, looked for as Node looks for what a package or another library names: in its own folder, then
 * in each folder above it. npm puts a library most need at the top, and another version of it inside the one that needs it.
 */
function libraryDir(neededBy, name, from = neededBy) {
    const dir = join(from, LIBRARIES, name);
    if (existsSync(dir)) {
        return dir;
    }
    const above = dirname(from);
    return above === from ? needed(join(neededBy, LIBRARIES, name)) : libraryDir(neededBy, name, above);
}
const libraryFile = (dir) => readJson(join(dir, PACKAGE_FILE), LibraryFile);
/** The folders of the libraries a package names, and of those each of them names in turn. */
function libraryDirs(neededBy, names, found = new Set()) {
    for (const dir of names.map((name) => libraryDir(neededBy, name)).filter((one) => !found.has(one))) {
        found.add(dir);
        libraryDirs(dir, Object.keys(libraryFile(dir).dependencies), found);
    }
    return found;
}
/** Where each library lies and where the release carries it. One that lies inside another comes with that one. */
function carriedLibraries(packageDir, names) {
    const inFolder = join(sep, LIBRARIES, sep);
    const dirs = [...libraryDirs(packageDir, names)];
    const carried = dirs
        .filter((dir) => !dirs.some((other) => dir.startsWith(join(other, sep))))
        .map((from) => ({ from, to: join(LIBRARIES, from.slice(from.lastIndexOf(inFolder) + inFolder.length)) }));
    for (const { from, to } of carried) {
        const other = carried.find((library) => library.to === to && library.from !== from);
        if (other !== undefined) {
            throw new Error(`A release can carry one ${to}, and the program needs two: ${from} and ${other.from}.`);
        }
    }
    return carried;
}
/**
 * Refuses a library that is installed at another version than the package file names. The package file names each
 * by one exact version, and the folder of a release is copied from what is installed, which an install on another
 * branch may have changed.
 */
function asNamed(packageDir, dependencies) {
    for (const [name, wanted] of Object.entries(dependencies)) {
        const { version } = libraryFile(libraryDir(packageDir, name));
        if (version !== wanted) {
            throw new Error(`A release carries ${name} at version ${wanted}, as the package file names it, and version ${version} is installed. Run npm ci, which installs what the lock file names.`);
        }
    }
}
/** Gives each package the release carries, such as the pages, the release's version, so what installs it can tell which it is. */
function versionCarried(packageFiles, version) {
    for (const file of packageFiles.filter((path) => existsSync(path))) {
        writeJson(file, { ...readJson(file, z.record(z.string(), z.unknown())), version });
    }
}
/**
 * Writes the folder of a release: all a machine needs to run this version, and nothing of how it is built. It holds
 * what the package file lists as the package, the package file, the libraries the program needs, and the two scripts
 * that put the harness's own Node on a machine. A project's start script fetches this folder as it is. For a person
 * it also holds the script that adds this version to a project, and a README with the line that fetches and runs it.
 */
export function releaseFolder({ packageDir, miseStarter, pin, nodeVersion }, target) {
    const { version, config, files, dependencies } = readJson(join(packageDir, PACKAGE_FILE), PackageFile);
    asNamed(packageDir, dependencies);
    const carried = [
        ...files.map((path) => ({ from: needed(join(packageDir, path)), to: path })),
        ...carriedLibraries(packageDir, Object.keys(dependencies)),
    ];
    for (const { from, to } of carried) {
        cpSync(from, join(target, to), { recursive: true, dereference: true });
    }
    versionCarried(files.map((path) => join(target, path, PACKAGE_FILE)), version);
    const packageFile = Object.entries(readJson(join(packageDir, PACKAGE_FILE), z.record(z.string(), z.unknown())));
    writeJson(join(target, PACKAGE_FILE), Object.fromEntries(packageFile.filter(([field]) => !TO_BUILD_IT.has(field))));
    writeText(join(target, MISE_STARTER), miseStarter);
    writeText(join(target, NODE_STARTER), nodeStarter(pin));
    writeText(join(target, ADD_SCRIPT), addScript(version, nodeVersion, config.releases));
    writeText(join(target, README), readme(config.releases));
}
/**
 * Why a version is not cut in the harness's repository, or nothing when it is: the commit the repository stands on
 * has the version's tag, and no tracked file differs from it. So a release always holds what its tag names.
 */
export function notCut(packageDir, version) {
    const tag = sourceTag(version);
    const tagged = commitAt(packageDir, `refs/tags/${tag}`);
    if (tagged === undefined) {
        return `Version ${version} is not cut: this repository has no tag ${tag}. Cut the version with npm version first.`;
    }
    if (commitAt(packageDir, "HEAD") !== tagged) {
        return `Version ${version} is not cut here: the tag ${tag} stands on another commit than this one. Check out the tag, or cut a new version with npm version.`;
    }
    // A release carries whole folders as they lie on the disk, so a file the commit does not hold counts as a change.
    // What git is told to ignore is the built program and the libraries, which are made from the commit.
    const [first] = changedPaths(packageDir, []);
    return first === undefined
        ? undefined
        : `Version ${version} is not released from a changed copy: ${first} is changed or new since the commit. Commit or undo that first.`;
}
const RELEASE_NAME = "Clover Harness";
/** An address that reaches no one: the top-level domain .invalid is kept for that (RFC 2606). */
const RELEASE_EMAIL = "releases@clover-harness.invalid";
/** Who commits a release. The releases repository is public, so a release shows no person's name or email (TASK-116). */
export const RELEASE_AUTHOR = `${RELEASE_NAME} <${RELEASE_EMAIL}>`;
/** The author and the committer of a release, over whatever the machine's git or its variables name. */
const AS_RELEASES = { GIT_AUTHOR_NAME: RELEASE_NAME, GIT_AUTHOR_EMAIL: RELEASE_EMAIL, GIT_COMMITTER_NAME: RELEASE_NAME, GIT_COMMITTER_EMAIL: RELEASE_EMAIL };
/** A character that may be part of a name, so a name inside a longer word is no match. */
const NAME_CHARACTER = "[A-Za-z0-9_-]";
/** Turns text into a pattern that matches it as it is. */
const literally = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/**
 * The files of a release, by their path in it, that hold one of the words or one of the names, as text or inside a
 * program. A release is public, so the one who cuts it names what must not be in it (TASK-116, TASK-117).
 */
export function privateIn(folder, { words, names }) {
    const sought = words.map((word) => Buffer.from(word));
    const named = names.map((name) => new RegExp(`(?<!${NAME_CHARACTER})${literally(name)}(?!${NAME_CHARACTER})`));
    return readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .filter((file) => {
        const bytes = readFileSync(file);
        // As latin1 every byte is one character, so a program's bytes are searched as they are.
        const text = bytes.toString("latin1");
        return sought.some((word) => bytes.includes(word)) || named.some((pattern) => pattern.test(text));
    })
        .map((file) => relative(folder, file).split(sep).join("/"))
        .sort();
}
/** The names of the projects on this machine, also one whose folder is gone, but the harness's own repository's, which a release may name. */
export function projectNamesKeptOut(sharedDir, harnessPackage) {
    return knownProjects(sharedDir)
        .filter(({ dir }) => !holdsPackage(dir, harnessPackage))
        .map(({ name }) => name);
}
/**
 * Commits the folder of a release as the next commit of the releases branch, tags it with the version's release tag and
 * pushes both in one step. Gives the commit. The branch shares nothing with the source beside it, so only the last
 * release is fetched to stand on. A version that is released already is refused: a project's start script holds the
 * commit of its version, so a tag never moves.
 */
export function publish(folder, version, address) {
    const tag = `refs/tags/${releaseTag(version)}`;
    const branch = `refs/heads/${RELEASES_BRANCH}`;
    const work = mkdtempSync(join(tmpdir(), "harness-release-"));
    try {
        const listed = gitIn(work, [...OVER_NETWORK, "ls-remote", "--refs", "--", address, branch, tag]);
        if (!listed.ok) {
            throw new Error(`The repository of the releases ${address} could not be read:\n${listed.out}`);
        }
        const there = listed.out.split("\n").map((line) => line.split("\t")[1]);
        if (there.includes(tag)) {
            throw new Error(`Version ${version} is released already: ${address} has the tag ${releaseTag(version)}. A released version is never changed. Cut a new version.`);
        }
        did(work, version, ["init", "--quiet"]);
        if (there.includes(branch)) {
            did(work, version, ["fetch", "--quiet", "--depth", "1", "--", address, branch], { network: true });
            did(work, version, ["reset", "--quiet", "--soft", "FETCH_HEAD"]);
        }
        cpSync(folder, work, { recursive: true });
        // Forced, so that a rule of the machine's own git to ignore a folder everywhere leaves nothing out of a release.
        did(work, version, ["add", "--all", "--force"]);
        did(work, version, ["commit", "--quiet", "--message", `Version ${version}`], { pointing: AS_RELEASES });
        did(work, version, ["push", "--quiet", "--atomic", "--", address, `HEAD:${branch}`, `HEAD:${tag}`], { network: true });
        return must(gitIn(work, ["rev-parse", "HEAD"]), "name the commit of the release");
    }
    finally {
        rmSync(work, { recursive: true, force: true });
    }
}
/** One step of git in the folder a release is committed from, named by its first word when it fails. A step over the network gives up when it stalls. */
function did(dir, version, step, { network = false, pointing = {} } = {}) {
    const answer = gitIn(dir, network ? [...OVER_NETWORK, ...step] : step, pointing);
    if (!answer.ok) {
        throw new Error(`Version ${version} could not be released. git ${step[0]} said:\n${answer.out}`);
    }
}
