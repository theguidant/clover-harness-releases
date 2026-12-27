import { m } from "../../paraglide/messages.js";
import type { Project } from "../harness/project.svelte.ts";
import type { Task } from "../harness/types.ts";
import { byNumber } from "./derive.ts";
/** A task with the project it is in. */
export interface PlacedTask {
    project: Project;
    task: Task;
}
/** The columns of the page, each with the order of its tasks. */
export declare const COLUMNS: readonly [{
    readonly status: "To Do";
    readonly title: ((inputs?: m.Work_Column_TodoInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/work_column_todo.js").LocalizedString) & import("../../paraglide/runtime.js").MessageMetadata<m.Work_Column_TodoInputs, {
        locale?: "en";
    }, {}>;
    readonly order: (a: Task, b: Task) => number;
}, {
    readonly status: "In Progress";
    readonly title: ((inputs?: m.Work_Column_In_ProgressInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/work_column_in_progress.js").LocalizedString) & import("../../paraglide/runtime.js").MessageMetadata<m.Work_Column_In_ProgressInputs, {
        locale?: "en";
    }, {}>;
    readonly order: typeof byNumber;
}, {
    readonly status: "Done";
    readonly title: ((inputs?: m.Work_Column_DoneInputs, options?: {
        locale?: "en";
    }) => import("../../paraglide/messages/work_column_done.js").LocalizedString) & import("../../paraglide/runtime.js").MessageMetadata<m.Work_Column_DoneInputs, {
        locale?: "en";
    }, {}>;
    readonly order: (a: Task, b: Task) => number;
}];
/** A project's tasks as a person counts them: a subtask stands by itself only while its parent is in another column. */
export declare function ownTasks({ data: { tasks } }: Project): Task[];
/** What a person wants to know of a task at a glance, each only when there is something to say. */
export declare function factsOf({ task, project: { data, sessions } }: PlacedTask, now: number): string[];
