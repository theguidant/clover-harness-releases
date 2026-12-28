import { changedRecords } from "./changed-records.js";
/** The name of a question on a task, by which it is answered: "TASK-12#2". */
function idOf(task, { number }) {
    return `${task}#${String(number)}`;
}
/** Whether a question waits for the user: nobody answered it yet. */
function isOpen({ answers }) {
    return answers.length === 0;
}
/** Every question on a task, in the order of the tasks and of the questions on each. */
function questionsOnTasks(workState, projectDir) {
    return workState.tasks(projectDir).flatMap(({ id: task, title, questions }) => questions.map((question) => ({ id: idOf(task, question), task, title, question })));
}
/** The questions on tasks that wait for the user (decision-179). */
export function openTaskQuestions(workState, projectDir) {
    return questionsOnTasks(workState, projectDir)
        .filter(({ question }) => isOpen(question))
        .map(({ id, task, title, question }) => ({ id, task, number: question.number, title, question: question.text, asked: question.time }));
}
/** Answers a question on a task in the user's words, and keeps who gave the answer. */
export function answerTaskQuestion(workState, program, projectDir, { question: id, answer, author }) {
    const open = questionsOnTasks(workState, projectDir).filter(({ question }) => isOpen(question));
    const found = open.find((asked) => asked.id === id);
    if (found === undefined) {
        const ids = open.length === 0 ? "There is none." : `They are: ${open.map((asked) => asked.id).join(", ")}.`;
        throw new Error(`${id} is not a question on a task that waits for an answer. ${ids}`);
    }
    workState.answerTaskQuestion(program, projectDir, { task: found.task, number: found.question.number }, answer.trim(), author);
    return `Answered ${id}.`;
}
/**
 * The answers on tasks that no agent has picked up: those the last commit of the task's file does not hold. The file may
 * have changed for another reason too, so the answers that were committed before are left out. A question can get another
 * answer later, which is new again.
 */
export function newTaskAnswers(workState, versionControl, projectDir) {
    const pickedUp = new Map(changedRecords(workState, versionControl, projectDir).flatMap((file) => {
        const before = versionControl.committedText(projectDir, file);
        const known = before === undefined ? [] : workState.questionsOf(before).map(({ number, answers }) => [number, answers.length]);
        return workState.taskLabels(projectDir, [file]).map(({ task }) => [task, new Map(known)]);
    }));
    if (pickedUp.size === 0) {
        return [];
    }
    return questionsOnTasks(workState, projectDir).flatMap(({ id, task, question: { number, text, answers } }) => {
        const known = pickedUp.get(task);
        return known === undefined ? [] : answers.slice(known.get(number) ?? 0).map((answer) => ({ id, question: text, answer: answer.text }));
    });
}
