import type { PrintedCommit } from "../printed.js";
import type { WorkState } from "../work-state/work-state.js";
import type { VersionControl } from "./version-control.js";
/** How many of the latest commits `harness commits` prints. */
export declare const COMMITS_SHOWN = 200;
/** The project's latest commits, as `harness commits` prints them: each with the task its subject starts with. */
export declare function commitsOf(versionControl: VersionControl, workState: WorkState, projectDir: string): PrintedCommit[];
