import { ASSUMPTION_LINE, DROPPED_ITEM_LINE, OPEN_CRITERION_LINE } from "./end-report.js";
/** The lines of a task's record that can put work off: what the agent assumed, why a criterion stays open, and why an item is dropped. */
const RECORD_LINES = [ASSUMPTION_LINE, OPEN_CRITERION_LINE, DROPPED_ITEM_LINE];
/** Words by which a line puts work off to another time or another task. */
const PUT_OFF = /\b(later|follow-?ups?|for now|not yet|in (the )?future|another task|a separate task|a task of its own|next version)\b/i;
/**
 * The lines of these comments that put work off and name no task (TASK-134). Work put off with no task is lost: nothing
 * lists it once the task is Done. `namesTask` says whether a line names a task's number.
 */
function unnamedPutOffs(comments, namesTask) {
    return comments
        .flatMap((comment) => comment.split("\n").map((line) => line.trim()))
        .filter((line) => RECORD_LINES.some((form) => form.test(line)) && PUT_OFF.test(line) && !namesTask(line));
}
/** Why comments are refused that put work off and name no task, with how to put it right. Nothing when none does. */
export function putOffRefusal(comments, namesTask, example) {
    const lines = unnamedPutOffs(comments, namesTask);
    if (lines.length === 0) {
        return undefined;
    }
    return [
        "These lines put work off and name no task, so the work would be lost once this task is Done:",
        ...lines.map((line) => `- ${line}`),
        `Make a task for each, and name its number in the line, such as ${example}. Work left out for good says so and why, with no word of putting it off. A line that puts nothing off says it in other words.`,
    ].join("\n");
}
