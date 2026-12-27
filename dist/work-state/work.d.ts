import type { Work } from "../printed.js";
import type { WorkState } from "./work-state.js";
/** The project's work state, as `harness work` prints it: each task with the claims among its comments and what it waits for, and the rest as the tool keeps it. */
export declare function workOf(workState: WorkState, projectDir: string): Work;
