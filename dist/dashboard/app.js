import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { COMMAND_NAME } from "../invocation/add-script.js";
import { DASHBOARD_COMMAND } from "../invocation/invocation.js";
import { saidBy } from "../tools/run.js";
/** The app as macOS names it: a folder it shows as one program. */
export const APP_BUNDLE = "Clover Harness.app";
/** The folder of the harness's package that holds the built app. */
const APP_DIR = "app";
/** How long macOS has to open the app. */
const OPEN_TIME_MS = 10_000;
/**
 * Puts the app of this version among the user's own applications, in the place of an earlier one, and opens it. Gives
 * where it is. It comes with a release that git fetched, so macOS does not hold it as a download from the internet.
 */
export function openApp({ packageDir, homeDir, platform }, run, env) {
    if (platform !== "darwin") {
        throw new Error(`The app is for macOS alone. Here, \`${COMMAND_NAME} ${DASHBOARD_COMMAND}\` opens the dashboard in the browser.`);
    }
    const built = join(packageDir, APP_DIR, APP_BUNDLE);
    if (!existsSync(built)) {
        throw new Error(`The app is not at ${built}. In the harness's own repository, build it with npm run build:app.`);
    }
    const app = join(homeDir, "Applications", APP_BUNDLE);
    rmSync(app, { recursive: true, force: true });
    cpSync(built, app, { recursive: true, verbatimSymlinks: true });
    const opened = run("open", [app], env, OPEN_TIME_MS);
    if (opened.status !== 0) {
        throw new Error(`The app is at ${app} and did not open. ${saidBy("open", opened)}`);
    }
    return app;
}
