import { Unusable } from "../errors.js";
import type { WorkState } from "./work-state.js";
type Kept = Pick<WorkState, "label" | "filesOutdated">;
/** Why the tool may not run in a project: its files there are of an earlier version. Nothing when they are not. */
export declare function outdated(workState: Kept, projectDir: string): Unusable | undefined;
/**
 * Refuses files of an earlier version. The tool may bring such files to its own version with any command, also one that only
 * reads, and then nothing says that they changed. Only setup does that, and says so. Whatever runs the tool in a project
 * asks this first.
 */
export declare function mustBePresent(workState: Kept, projectDir: string): void;
export {};
