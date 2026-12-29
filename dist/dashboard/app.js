import { accessSync, constants, cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { COMMAND_NAME } from "../invocation/add-script.js";
import { DASHBOARD_COMMAND } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
/** The app as macOS names it: a folder it shows as one program. */
export const APP_BUNDLE = "Clover Harness.app";
/** The folder of the harness's package that holds the built app. */
const APP_DIR = "app";
/** The Applications folder Finder shows, where Homebrew too puts apps (decision-183). */
export const APPLICATIONS_DIR = "/Applications";
/** How long macOS has to open the app. */
const OPEN_TIME_MS = 10_000;
/**
 * Puts the app of this version in the Applications folder Finder shows, in the place of an earlier one, takes away the copy
 * an earlier version put in the home's own Applications folder, and opens it. Gives where it is. It comes with a release
 * that git fetched, so macOS does not hold it as a download from the internet.
 */
export function openApp({ packageDir, homeDir, applicationsDir, platform }, run, env) {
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
    const app = join(applicationsDir, APP_BUNDLE);
    rmSync(app, { recursive: true, force: true });
    cpSync(built, app, { recursive: true, verbatimSymlinks: true });
    rmSync(join(homeDir, "Applications", APP_BUNDLE), { recursive: true, force: true });
    const opened = run("open", [app], env, OPEN_TIME_MS);
    if (opened.status !== 0) {
        throw new Error(`The app is at ${app} and did not open. ${saidBy("open", opened)}`);
    }
    return app;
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
