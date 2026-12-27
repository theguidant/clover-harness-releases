import type { Condition } from "../conditions/condition.js";
/**
 * Where the harness's tools come from. It keeps every tool on the harness's list at its pinned version,
 * and gives a tool's program by its full path, so a check never searches the PATH and never knows how its tool arrived.
 */
export interface ToolSource {
    /** What is not at its pinned state, one sentence each. Empty when every tool is. Reads only. */
    notReady(): string[];
    /** Brings every listed tool to its pinned state. Does nothing to what already is. */
    bringToState(): void;
    /** The full path of a listed tool's program. Unusable, with the way to put it right, when it is not installed. */
    programOf(tool: string): string;
}
/** The tools, as one more thing setup keeps right and the check command reports. */
export declare function toolsAtPinnedState(source: ToolSource): Condition;
