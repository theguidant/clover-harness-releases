import { type RunProgram } from "../../tools/run.js";
import type { WorkState } from "../work-state.js";
/**
 * Backlog.md, a task tool that keeps tasks, documents and decisions as plain files in the project's `backlog` folder
 * and changes them through its own commands. Its program is a Node script, so it runs on the Node that runs the harness.
 */
export declare function backlogMd(run?: RunProgram, env?: NodeJS.ProcessEnv, nodeFile?: string): WorkState;
