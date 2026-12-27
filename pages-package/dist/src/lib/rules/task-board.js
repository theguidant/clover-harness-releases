import { m } from "../../paraglide/messages.js";
import { ago, byNumber, ms, sessionWithId } from "./derive.js";
const DAY_MS = 24 * 60 * 60 * 1000;
const updatedAt = ({ updated }) => (updated === null ? 0 : ms(updated));
/** The columns of the page, each with the order of its tasks. */
export const COLUMNS = [
    // What can start now comes first.
    { status: "To Do", title: m.work_column_todo, order: (a, b) => Math.sign(a.waitsFor.length) - Math.sign(b.waitsFor.length) || byNumber(a, b) },
    { status: "In Progress", title: m.work_column_in_progress, order: byNumber },
    { status: "Done", title: m.work_column_done, order: (a, b) => updatedAt(b) - updatedAt(a) },
];
/** A project's tasks as a person counts them: a subtask stands by itself only while its parent is in another column. */
export function ownTasks({ data: { tasks } }) {
    const status = new Map(tasks.map((task) => [task.id, task.status]));
    return tasks.filter(({ parent, status: own }) => parent === null || status.get(parent) !== own);
}
/** What a person wants to know of a task at a glance, each only when there is something to say. */
export function factsOf({ task, project: { data, sessions } }, now) {
    const facts = [];
    const { status, updated, labels, criteria, waitsFor } = task;
    const children = data.tasks.filter(({ parent }) => parent === task.id);
    if (children.length > 0) {
        facts.push(m.tasks_subtasks({ done: children.filter((child) => child.status === "Done").length, total: children.length }));
    }
    if (status === "Done") {
        return updated === null ? facts : [...facts, ago(updated, now)];
    }
    if (data.userTasks.some(({ id }) => id === task.id) || data.taskQuestions.some((question) => question.task === task.id)) {
        facts.push(m.tasks_waits_for_you());
    }
    if (waitsFor.length > 0) {
        facts.push(m.tasks_waits_for({ tasks: waitsFor.join(", ") }));
    }
    if (labels.includes("deferred")) {
        facts.push(m.work_questions_deferred());
    }
    if (status !== "In Progress") {
        return facts;
    }
    const chat = sessionWithId(sessions, task.claims.at(-1)?.session);
    if (chat !== undefined) {
        facts.push(chat.name);
    }
    if (criteria.length > 0) {
        facts.push(m.tasks_criteria({ checked: criteria.filter(({ checked }) => checked).length, total: criteria.length }));
    }
    const quietFor = updated === null ? 0 : now - ms(updated);
    if (quietFor > DAY_MS) {
        facts.push(m.tasks_no_update({ count: Math.floor(quietFor / DAY_MS) }));
    }
    return facts;
}
