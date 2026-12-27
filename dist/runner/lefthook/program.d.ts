import type { HookOutput } from "../../agents/agent.js";
import { type RunProgram } from "../../tools/run.js";
import type { HookStart } from "../runner.js";
/**
 * Starts lefthook from the tool source on one git hook the harness installs, in the project folder, with git's
 * arguments and git's environment, so each check reads the index git named. lefthook's own variables are left out.
 */
export declare function startHook(run: RunProgram, { hookName, args, projectDir, env, tools }: HookStart): HookOutput;
