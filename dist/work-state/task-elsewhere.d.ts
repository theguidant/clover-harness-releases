import { type RunProgram } from "../tools/run.js";
import type { WorkState } from "./work-state.js";
/** A task for another project on this machine. */
export interface TaskElsewhere {
    /** The project the task is for: its name, as the projects on this machine list it, or its folder. */
    to: string;
    title: string;
    /** Why it is needed, and where it was found. */
    description: string;
}
/**
 * Adds a task to another project on this machine, with that project's own harness in its own folder, so the task is made by
 * the version that project runs and its own rules (decision-182). Gives what that harness printed. In place of joining
 * projects in a Backlog.md workspace, which mixes the other project's tasks into this one's lists (TASK-100).
 */
export declare function addTaskElsewhere({ sharedDir, projectDir }: {
    sharedDir: string;
    projectDir: string;
}, { to, title, description }: TaskElsewhere, workState: WorkState, run: RunProgram, env: Readonly<Record<string, string>>): string;
