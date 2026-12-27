import { type RunContext } from "./check.js";
/** How the agent gives a task the label of its area, and the project's areas, in one sentence (decision-127). */
export declare function areaLabelling(context: RunContext): string;
/**
 * Makes the project keep its work in one tool, and tells the agent so at the start of every session:
 * the rules for keeping the work there, and the tasks in progress, so a fresh session knows where to pick up.
 * Before an action it refuses a change by an edit tool to a file the tool keeps itself: those change only through
 * the tool's commands, which keep them in the form the tool reads (decisions 73 and 74).
 * A change a shell command makes is not caught here.
 * On a commit's message it refuses one that names no task and does not say that it has none, so every commit leads to its task.
 * Setup starts the tool in the project when it is missing (decision-70, the work state spec).
 */
export declare const workState: import("./check.js").Check;
