import type { HarnessLog } from "../app-logs/harness-log.js";
import { type RunProgram } from "../tools/run.js";
/** The app as macOS names it: a folder it shows as one program. */
export declare const APP_BUNDLE = "Clover Harness.app";
/** The Applications folder Finder shows, where Homebrew too puts apps (decision-183). */
export declare const APPLICATIONS_DIR = "/Applications";
/** Where the app is taken from and put, and the system it is for. */
export interface AppPlace {
    packageDir: string;
    /** The user's home folder, whose own Applications folder held the app before decision-183. */
    homeDir: string;
    /** Where the app goes: the Applications folder Finder shows. */
    applicationsDir: string;
    platform: NodeJS.Platform;
}
/**
 * Puts the app of this version in the Applications folder Finder shows, in the place of an earlier one, takes away the copy
 * an earlier version put in the home's own Applications folder, and opens it. Gives where it is. A copy that runs, from
 * either place, quits first and stops the server it started, so the new one starts its own. It comes with a release
 * that git fetched, so macOS does not hold it as a download from the internet.
 */
export declare function openApp({ packageDir, homeDir, applicationsDir, platform }: AppPlace, run: RunProgram, env: Readonly<Record<string, string>>, log: HarnessLog): Promise<string>;
