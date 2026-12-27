import type { Condition } from "../conditions/condition.js";
import type { ToolSource } from "../tools/tool-source.js";
import type { NewTask, WorkState } from "./work-state.js";
/** The words of a missing task: what is wrong, and what setup says it did. */
export interface MissingTask {
    /** Why the project needs the task, as the start of a sentence, such as "The project had files before the harness". */
    why: string;
    /** What the task is for, such as "the plans from before the harness". */
    purpose: string;
}
/** That a project has a task the harness makes for it, as one more thing setup keeps right. It is made once: a task with its title counts, whatever its status. */
export declare function taskMade(workState: WorkState, tools: ToolSource, task: NewTask, { why, purpose }: MissingTask): Condition;
