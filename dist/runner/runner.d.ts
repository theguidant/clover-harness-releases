import type { HookOutput } from "../agents/agent.js";
import type { Moment } from "../contracts/moment.js";
import type { PlannedFile } from "../files/project-files.js";
import type { Condition } from "../conditions/condition.js";
import type { WriteRequest } from "../write-request.js";
import type { ToolSource } from "../tools/tool-source.js";
/** A git hook as git started it, handed on by the harness program that the hook file starts. */
export interface HookStart {
    /** git's name for the hook, such as "pre-commit". */
    hookName: string;
    /** What git passed to the hook. */
    args: readonly string[];
    projectDir: string;
    /** git's environment, with the index it named for the commit. */
    env: Readonly<Record<string, string>>;
    /** Where the runner's own program comes from. */
    tools: ToolSource;
}
interface RunnerReport {
    files: PlannedFile[];
    conditions: Condition[];
}
/**
 * Starts the checks at the moments git starts, such as a commit. Writes nothing itself:
 * it plans its files and names what else must hold, and setup keeps both right.
 * A new runner is its folder and one line in the wiring.
 */
export interface Runner {
    /** The moments this runner can start a check at. */
    moments: readonly Moment[];
    plan(request: WriteRequest): RunnerReport;
    /**
     * Whether a commit in a work folder the harness has not reached yet, such as one on an older branch, goes through with a
     * warning, once the checks that run anywhere pass there. It is refused otherwise. Does nothing when that is so already.
     */
    letUnreached(projectDir: string, lets: boolean): void;
    /** Starts the checks of one git hook. What the runner said, and how it ended, go back to git. */
    startHook(start: HookStart): HookOutput;
}
export {};
