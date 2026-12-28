import { changedRecords } from "./changed-records.js";
/** The label of a task only the user can do. The user's name as its owner would not tell: agents work on tasks in that name too. */
export const USER_TASK_LABEL = "for-user";
/** Whether only the user can do the task (decision-168). */
export function isUserTask({ labels }) {
    return labels.includes(USER_TASK_LABEL);
}
/** The comment that keeps who finished the task, with what the user said of it. */
const FINISHED_LINE = /^Done by the user on \d{4}-\d{2}-\d{2}\.(?: Note: (.+))?$/;
/** The tasks that wait for the user, in the order of their numbers, with when each was made. */
export function openUserTasks(workState, projectDir) {
    return workState
        .tasks(projectDir)
        .filter((task) => isUserTask(task) && !workState.done(task.status))
        .map(({ id, title, created }) => ({ id, title, created }));
}
/** Marks a task of the user done, on their word, and keeps the day and what they said as a comment. */
export function finishUserTask(workState, program, projectDir, { task, note, day, author }) {
    const open = openUserTasks(workState, projectDir);
    if (!open.some(({ id }) => id === task)) {
        const ids = open.length === 0 ? "There is none." : `They are: ${open.map(({ id }) => id).join(", ")}.`;
        throw new Error(`${task} is not a task that waits for the user. ${ids}`);
    }
    const words = note?.replace(/\s+/g, " ").trim();
    workState.finishTask(program, projectDir, task, `Done by the user on ${day}.${words === undefined || words === "" ? "" : ` Note: ${words}`}`, author);
    return `Marked ${task} done.`;
}
/** The tasks the user finished and no agent has picked up, each with the user's note when there is one. */
export function finishedUserTasks(workState, versionControl, projectDir) {
    const changed = new Set(workState.taskLabels(projectDir, changedRecords(workState, versionControl, projectDir)).filter(isUserTask).map(({ task }) => task));
    if (changed.size === 0) {
        return [];
    }
    return workState.tasks(projectDir).flatMap(({ id, title, status, comments }) => {
        const finished = comments.map(({ text }) => FINISHED_LINE.exec(text)).filter((line) => line !== null).at(-1);
        if (!changed.has(id) || !workState.done(status) || finished === undefined) {
            return [];
        }
        const note = finished[1];
        return [{ id, title, ...(note !== undefined && { note }) }];
    });
}
