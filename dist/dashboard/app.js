import { accessSync, constants, cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as later } from "node:timers/promises";
import { COMMAND_NAME } from "../invocation/add-script.js";
import { DASHBOARD_COMMAND } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
/** The app as macOS names it: a folder it shows as one program. */
export const APP_BUNDLE = "Clover Harness.app";
/** The folder of the harness's package that holds the built app. */
const APP_DIR = "app";
/** The Applications folder Finder shows, where Homebrew too puts apps (decision-183). */
export const APPLICATIONS_DIR = "/Applications";
/** How long macOS has to open the app, and a copy that runs to quit. */
const OPEN_TIME_MS = 10_000;
/** How often a copy that was told to quit is looked at again. */
const QUIT_LOOK_MS = 100;
/**
 * Puts the app of this version in the Applications folder Finder shows, in the place of an earlier one, takes away the copy
 * an earlier version put in the home's own Applications folder, and opens it. Gives where it is. A copy that runs, from
 * either place, quits first and stops the server it started, so the new one starts its own. It comes with a release
 * that git fetched, so macOS does not hold it as a download from the internet.
 */
export async function openApp({ packageDir, homeDir, applicationsDir, platform }, run, env, log) {
    if (platform !== "darwin") {
        throw new Error(`The app is for macOS alone. Here, \`${COMMAND_NAME} ${DASHBOARD_COMMAND}\` opens the dashboard in the browser.`);
    }
    const built = join(packageDir, APP_DIR, APP_BUNDLE);
    if (!existsSync(built)) {
        throw new Error(`The app is not at ${built}. In the harness's own repository, build it with npm run build:app.`);
    }
    if (!writable(applicationsDir)) {
        throw new Error(`You cannot write to ${applicationsDir}, so the app is not there. An administrator of this Mac can put it there: sudo cp -R '${built}' '${applicationsDir}/'`);
    }
    await quitRunning(appId(built, run, env), run, env, log);
    const app = join(applicationsDir, APP_BUNDLE);
    rmSync(app, { recursive: true, force: true });
    cpSync(built, app, { recursive: true, verbatimSymlinks: true });
    rmSync(join(homeDir, "Applications", APP_BUNDLE), { recursive: true, force: true });
    const opened = run("open", [app], env, OPEN_TIME_MS);
    if (opened.status !== 0) {
        const problem = `The app is at ${app} and did not open. ${saidBy("open", opened)}`;
        log.error(problem);
        throw new Error(problem);
    }
    log.info({ app }, "Opened the app");
    return app;
}
/** The id macOS knows the app by, as the built app's own Info.plist gives it. */
function appId(built, run, env) {
    const read = run("plutil", ["-extract", "CFBundleIdentifier", "raw", "-o", "-", join(built, "Contents", "Info.plist")], env, OPEN_TIME_MS);
    if (read.status !== 0) {
        throw new Error(`The app at ${built} has no id macOS knows it by. ${saidBy("plutil", read)}`);
    }
    return read.stdout.trim();
}
/** The process ids of the copies of an app that run, wherever they lie, as macOS's own list of open apps gives them. */
function runningCopies(id, run, env) {
    const listed = (args) => {
        const asked = run("lsappinfo", args, env, OPEN_TIME_MS);
        if (asked.status !== 0) {
            throw new Error(`The copies of the app that run are not known. ${saidBy("lsappinfo", asked)}`);
        }
        return asked.stdout;
    };
    return [...listed(["find", `bundleid=${id}`]).matchAll(/ASN:0x[\da-f]+-0x[\da-f]+-/gi)].flatMap(([asn]) => [...listed(["info", "-only", "pid", asn]).matchAll(/"pid"=(\d+)/g)].map(([, pid]) => Number(pid)));
}
/** Tells each copy of the app that runs to quit, as macOS does when it shuts down, and waits until it has. */
async function quitRunning(id, run, env, log) {
    const copies = runningCopies(id, run, env);
    if (copies.length > 0) {
        log.info({ pids: copies }, "Telling the running app to quit, to put this version in its place");
    }
    copies.forEach((pid) => process.kill(pid, "SIGTERM"));
    const until = Date.now() + OPEN_TIME_MS;
    while (copies.some(runs)) {
        if (Date.now() > until) {
            log.error({ pids: copies.filter(runs) }, "The running app did not quit");
            throw new Error(`The app that runs did not quit in ${String(OPEN_TIME_MS / 1000)} seconds. Quit it, then run this again.`);
        }
        await later(QUIT_LOOK_MS);
    }
}
/** Whether a process runs still. */
function runs(pid) {
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (error) {
        if (error instanceof Error && "code" in error && error.code === "ESRCH") {
            return false;
        }
        throw error;
    }
}
/** Whether this user may put files in a folder. */
function writable(dir) {
    try {
        accessSync(dir, constants.W_OK);
        return true;
    }
    catch {
        return false;
    }
}
