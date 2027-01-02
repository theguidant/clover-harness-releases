import type { AppLogs } from "../printed.js";
import type { VersionControl } from "../version-control/version-control.js";
/** The top-level folder the applications of a project write their logs in, as the skill `logging` has them do (decision-170). */
export declare const LOGS_FOLDER = "logs";
export declare function appLogs(projectDir: string): AppLogs;
/** The size of the logs in one line. */
export declare function logsText(projectDir: string): string;
/**
 * Clears the applications' logs, on the user's word: nothing else ever does. A file an application may still have open is
 * emptied and stays, since what it writes to a file that was removed is lost. Refused when the project keeps files there.
 */
export declare function clearLogs(versionControl: VersionControl, projectDir: string, now: number): string;
