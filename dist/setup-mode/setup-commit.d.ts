import type { VersionControl } from "../version-control/version-control.js";
/** Whether the project's last commit holds what setup wrote, told by the lock. */
export declare function setupCommitted(versionControl: VersionControl, projectDir: string): boolean;
/**
 * Whether the project held work of its own before the harness: its last commit holds more than a git host's starter
 * files, and not yet the lock, which the commit of the setup brings. So it is false again once the setup is committed.
 */
export declare function hadWork(versionControl: VersionControl, projectDir: string): boolean;
