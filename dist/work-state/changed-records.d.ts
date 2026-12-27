import type { VersionControl } from "../version-control/version-control.js";
import type { WorkState } from "./work-state.js";
/**
 * The work state's own files that are changed and not committed. Whoever acts on what the user answered or finished
 * commits its file with that work, so git tells what no agent has picked up, and nothing else is kept. None outside a repository.
 */
export declare function changedRecords(workState: WorkState, versionControl: VersionControl, projectDir: string): string[];
