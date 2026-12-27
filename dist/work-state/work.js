import { claimsIn } from "./claims.js";
import { correctionLines } from "./corrections.js";
import { openQuestions } from "./questions.js";
import { openTaskQuestions } from "./task-questions.js";
import { openUserTasks } from "./user-tasks.js";
/** Each task with the tasks it waits for: those it depends on that are not done. A task that is done waits for none. */
function withWaiting(workState, tasks) {
    const open = new Set(tasks.filter(({ status }) => !workState.done(status)).map(({ id }) => id));
    return tasks.map((task) => ({ ...task, waitsFor: open.has(task.id) ? task.dependencies.filter((id) => open.has(id)) : [] }));
}
/** The project's work state, as `harness work` prints it: each task with the claims among its comments and what it waits for, and the rest as the tool keeps it. */
export function workOf(workState, projectDir) {
    return {
        tasks: withWaiting(workState, workState.tasks(projectDir)).map((task) => ({ ...task, claims: claimsIn(task.comments) })),
        decisions: workState.decisions(projectDir),
        documents: workState.documents(projectDir),
        questions: openQuestions(workState, projectDir),
        taskQuestions: openTaskQuestions(workState, projectDir),
        userTasks: openUserTasks(workState, projectDir).map(({ id }) => id),
        corrections: correctionLines(workState, projectDir),
    };
}
