import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { chmodSync, lstatSync, mkdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import * as z from "zod";
import { Platform, ProgramPin } from "../contracts/tool-pin.js";
import { Unusable } from "../errors.js";
import { parseJson, readJson } from "../files/json.js";
import { TOOLS_DATA } from "../invocation/place.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { TOOLS_DIR } from "../package.js";
import { downloadFile, ProgramFault, runProgram, saidBy, TRY_AGAIN, variablesOf, withoutVariablesOf, } from "./run.js";
import { sharedFolder } from "../files/shared-folder.js";
/** The pin of mise itself. */
export const PIN_FILE = join(TOOLS_DIR, "mise-program.json");
/** Asking whether anything needs installing takes a fraction of a second. */
const ASK_TIME_LIMIT_MS = 30_000;
/** A first install downloads every tool. Far past this, mise is stuck. */
const INSTALL_TIME_LIMIT_MS = 15 * 60_000;
/** What to do when mise did not finish installing. */
const INSTALL_AGAIN = `Check the network connection and run ${SETUP_AS_TYPED} again.`;
/** The platform as mise names it, for the systems the lock file covers. */
export function platformOf(system, arch) {
    const named = Platform.safeParse(`${system === "darwin" ? "macos" : system}-${arch}`);
    if (!named.success) {
        throw new Error(`The harness has no tools for ${system} on ${arch}. It runs on macOS, Linux and WSL.`);
    }
    return named.data;
}
/** The name of mise's program. mise reads the name it was started by, and takes any other for a tool's. */
export const PROGRAM_NAME = "mise";
/** What mise's own variables start with. By one a person's environment could change what mise does for the harness. */
export const OWN_PREFIX = "MISE_";
/** Where the pinned mise is kept under the shared folder: under its version, so two harness versions can keep theirs side by side. */
export function programParts(pin) {
    return [PROGRAM_NAME, pin.version, PROGRAM_NAME];
}
export function programFile({ folder, pin }) {
    return join(folder, ...programParts(pin));
}
/** The home folder mise runs with, under the shared folder. */
const HOME = ["home"];
/**
 * Every folder mise and the programs it starts keep things in: the variable that names it, then its place under the
 * shared folder. The script that fetches Node before the harness can run is written from this list too.
 */
export const KEPT_IN_FOLDER = [
    ["HOME", ...HOME],
    ["XDG_CACHE_HOME", ...HOME, ".cache"],
    ["XDG_CONFIG_HOME", ...HOME, ".config"],
    ["XDG_DATA_HOME", ...HOME, ".local", "share"],
    ["XDG_STATE_HOME", ...HOME, ".local", "state"],
    ["MISE_DATA_DIR", TOOLS_DATA],
    ["MISE_CACHE_DIR", "cache"],
    ["MISE_STATE_DIR", "state"],
    ["MISE_CONFIG_DIR", "config"],
    ["MISE_GLOBAL_CONFIG_FILE", "config", "mise.toml"],
    ["MISE_SYSTEM_CONFIG_DIR", "system"],
];
/** How mise is told to install what the list names, checked against the lock file. Quiet leaves out the progress lines, so a refusal shows only what mise says went wrong. */
export const INSTALL_ARGS = ["install", "--locked", "--quiet"];
/**
 * The variables mise runs with: none of the person's own mise variables, every folder mise keeps inside the shared folder,
 * the shipped list trusted, no config read from the folders above it (such as the project's own `mise.toml`), and no prompts.
 * Its home folder is in the shared folder too, so nothing mise or the programs it starts keep lands in the person's own.
 */
export function miseEnvironment({ folder, listDir, env }) {
    return {
        ...withoutVariablesOf(env, OWN_PREFIX),
        ...Object.fromEntries(KEPT_IN_FOLDER.map(([name, ...parts]) => [name, join(folder, ...parts)])),
        MISE_TRUSTED_CONFIG_PATHS: listDir,
        MISE_CEILING_PATHS: dirname(listDir),
        MISE_YES: "1",
    };
}
/** The home folder mise runs with. */
function miseHome(folder) {
    return join(folder, ...HOME);
}
function sha256Of(file) {
    return createHash("sha256").update(readFileSync(file)).digest("hex");
}
/**
 * The files this process already found to have their pinned checksum, each with what the system said of the file then.
 * The installer is some 150 MB, so its checksum is worked out once for a file that has not changed since.
 */
const foundRight = new Map();
/** Whether the pinned mise is in its place: a regular file, never a link, with the pinned checksum. Only then is it run. */
function fetched(options) {
    const file = programFile(options);
    const stats = lstatSync(file, { throwIfNoEntry: false });
    if (stats?.isFile() !== true) {
        return false;
    }
    const wanted = options.pin.sha256[options.platform];
    const asSeen = JSON.stringify([wanted, stats.ino, stats.size, stats.mtimeMs, stats.ctimeMs]);
    if (foundRight.get(file) === asSeen) {
        return true;
    }
    const right = sha256Of(file) === wanted;
    if (right) {
        foundRight.set(file, asSeen);
    }
    return right;
}
/** Fetches the pinned mise from its release, unless it is already there with the pinned checksum. A file that does not match is refused. */
function fetchMise(options) {
    if (fetched(options)) {
        return;
    }
    const { pin, platform, download } = options;
    const file = programFile(options);
    // A name of this process alone, so two setups at once each download their own; the rename into place is the last step.
    const part = `${file}.${String(process.pid)}.part`;
    mkdirSync(dirname(file), { recursive: true });
    try {
        download(`https://github.com/jdx/mise/releases/download/v${pin.version}/mise-v${pin.version}-${platform}`, part);
        if (sha256Of(part) !== pin.sha256[platform]) {
            throw new Error(`The download of mise ${pin.version} for ${platform} does not match its pinned checksum, so the harness will not use it.`);
        }
        chmodSync(part, 0o755);
        renameSync(part, file);
    }
    finally {
        rmSync(part, { force: true });
    }
}
/** Runs the pinned mise on the shipped list. When it cannot be run to its end, the fault says what to do next. */
function mise(options, args, timeLimitMs, next) {
    mkdirSync(miseHome(options.folder), { recursive: true });
    try {
        return options.run(programFile(options), ["--cd", options.listDir, ...args], miseEnvironment(options), timeLimitMs);
    }
    catch (error) {
        if (error instanceof ProgramFault) {
            throw new ProgramFault(`${error.message} ${next}`, { cause: error });
        }
        throw error;
    }
}
function said(run) {
    return saidBy(PROGRAM_NAME, run);
}
/** What `mise ls --json` answers: the tools on the list, by their full names. */
const Listed = z.record(z.string(), z.unknown());
/** Whether a tool is on the shipped list, by the last part of its full name ("aqua:betterleaks/betterleaks" is betterleaks). */
function onTheList(options, tool) {
    const run = mise(options, ["ls", "--current", "--json"], ASK_TIME_LIMIT_MS, TRY_AGAIN);
    if (run.status !== 0) {
        throw new Error(`mise could not list the harness's tools:\n${said(run)}`);
    }
    const names = Object.keys(parseJson(run.stdout, Listed, "mise's list of the harness's tools"));
    return names.some((name) => name.split(/[:/]/).at(-1) === tool);
}
/** The full path of a tool's program, as mise gives it. Unusable when it is not there to run. */
function lookUp(options, tool) {
    const named = `The tool "${tool}"`;
    const notInstalled = new Unusable(named, `is not installed. Run ${SETUP_AS_TYPED} to install it.`);
    if (!fetched(options)) {
        throw notInstalled;
    }
    const run = mise(options, ["which", tool], ASK_TIME_LIMIT_MS, TRY_AGAIN);
    if (run.status !== 0) {
        throw onTheList(options, tool) ? notInstalled : new Unusable(named, "is not on the harness's tool list.");
    }
    const path = run.stdout.trim();
    if (!isAbsolute(path) || statSync(path, { throwIfNoEntry: false })?.isFile() !== true) {
        throw new Unusable(named, `is not where mise says it is ("${path}"). Run ${SETUP_AS_TYPED} to install it again.`);
    }
    return path;
}
/** The tool source that installs through mise, in locked mode, from the list and lock file shipped in the harness. */
export function miseSource(options) {
    return {
        notReady() {
            if (!fetched(options)) {
                return [`The harness's tool installer (mise ${options.pin.version}) is not downloaded yet.`];
            }
            let run;
            try {
                run = mise(options, ["install", "--locked", "--dry-run-code"], ASK_TIME_LIMIT_MS, TRY_AGAIN);
            }
            catch (error) {
                if (error instanceof ProgramFault) {
                    return [error.message];
                }
                throw error;
            }
            return run.status === 0
                ? []
                : [`The harness's tools are not all installed at the versions in its lock file:\n${said(run)}`];
        },
        bringToState() {
            fetchMise(options);
            const run = mise(options, INSTALL_ARGS, INSTALL_TIME_LIMIT_MS, INSTALL_AGAIN);
            if (run.status !== 0) {
                throw new Error(`mise could not install the harness's tools:\n${said(run)}`);
            }
        },
        programOf(tool) {
            try {
                return lookUp(options, tool);
            }
            catch (error) {
                if (error instanceof ProgramFault) {
                    throw new Unusable(`The tool "${tool}"`, `cannot be looked up: ${error.message}`, { cause: error });
                }
                throw error;
            }
        },
    };
}
const RUN_AGAIN = "Check the network connection and run it again.";
/**
 * mise's own install script for the pinned mise, as the pinned mise writes it: a script that downloads that one
 * version for the system it runs on and compares the download with a checksum it holds. A release carries it, so
 * a machine with nothing gets the same mise the harness pins. For the harness's developers, at a release.
 */
export function miseStarter(options) {
    fetchMise(options);
    const { version } = options.pin;
    const run = mise(options, ["generate", "install-script", "--version", version], INSTALL_TIME_LIMIT_MS, RUN_AGAIN);
    if (run.status !== 0) {
        throw new Error(`mise could not write its install script:\n${said(run)}`);
    }
    if (!run.stdout.includes(`v${version}`)) {
        throw new Error(`The install script mise wrote does not name its pinned version ${version}, so it is not put into a release.`);
    }
    return run.stdout;
}
/** Writes the lock file again from the tool list, for every platform the list names. For the harness's developers, after the list changes. */
export function lockTools(options) {
    fetchMise(options);
    const run = mise(options, ["lock"], INSTALL_TIME_LIMIT_MS, RUN_AGAIN);
    if (run.status !== 0) {
        throw new Error(`mise could not write the lock file:\n${said(run)}`);
    }
}
/** The mise source as installed: the shipped list and pin, this system, real programs and downloads. */
export function installedMise(folder) {
    return {
        folder,
        listDir: TOOLS_DIR,
        pin: readJson(PIN_FILE, ProgramPin),
        platform: platformOf(process.platform, process.arch),
        env: variablesOf(process.env),
        run: runProgram,
        download: downloadFile,
    };
}
/** The mise source as installed, in the shared folder of the user who runs the harness. */
export function usersMise() {
    return installedMise(sharedFolder(process.env, homedir()));
}
