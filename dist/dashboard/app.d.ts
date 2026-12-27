import { type RunProgram } from "../tools/run.js";
/** The app as macOS names it: a folder it shows as one program. */
export declare const APP_BUNDLE = "Clover Harness.app";
/** Where the app is taken from and put, and the system it is for. */
export interface AppPlace {
    packageDir: string;
    /** The user's home folder. */
    homeDir: string;
    platform: NodeJS.Platform;
}
/**
 * Puts the app of this version among the user's own applications, in the place of an earlier one, and opens it. Gives
 * where it is. It comes with a release that git fetched, so macOS does not hold it as a download from the internet.
 */
export declare function openApp({ packageDir, homeDir, platform }: AppPlace, run: RunProgram, env: Readonly<Record<string, string>>): string;
