import { changedRecords } from "./changed-records.js";
import { RULE_PROPOSAL_TITLE } from "./rule-proposals.js";
import { DECISION_STATUS } from "./work-state.js";
/** What the user can answer to a question: the status its decision gets, and the word the answer is written with. */
const ANSWERS = {
    accept: { status: DECISION_STATUS.accepted, word: "yes" },
    reject: { status: DECISION_STATUS.rejected, word: "no" },
    defer: { status: DECISION_STATUS.deferred, word: "later" },
};
/** The line that keeps an answer, at the end of its decision's text. */
const ANSWER_LINE = /^Answered by the user on \d{4}-\d{2}-\d{2}: (.+)$/gm;
/** The last answer in a decision's text: its word, and its note when it has one. Nothing when it has none. */
function lastAnswer(decision) {
    return [...decision.matchAll(ANSWER_LINE)].at(-1)?.[1];
}
/**
 * The questions that wait for the user, each a decision proposed and not answered, or put off (decision-152). A rule
 * proposed for the project is none: its answer also changes the rules file, so it has its own list.
 */
export function openQuestions(workState, projectDir) {
    return workState
        .decisions(projectDir)
        .filter(({ status, title }) => (status === DECISION_STATUS.proposed || status === DECISION_STATUS.deferred) && !title.startsWith(RULE_PROPOSAL_TITLE))
        .map(({ id, title, status, context, decision, date }) => ({ id, question: title, context, recommendation: decision, deferred: status === DECISION_STATUS.deferred, date }));
}
/** Answers a question: gives its decision the status, and keeps the day and the note below what was recommended. */
export function answerQuestion(workState, program, projectDir, { decision, answer, note, day }) {
    const open = openQuestions(workState, projectDir);
    const question = open.find(({ id }) => id === decision);
    if (question === undefined) {
        const ids = open.length === 0 ? "There is none." : `They are: ${open.map(({ id }) => id).join(", ")}.`;
        throw new Error(`${decision} is not a question that waits for an answer. ${ids}`);
    }
    const { status, word } = ANSWERS[answer];
    const words = note?.replace(/\s+/g, " ").trim().replace(/\.$/, "");
    const line = `Answered by the user on ${day}: ${word}.${words === undefined || words === "" ? "" : ` Note: ${words}.`}`;
    workState.setDecisionStatus(program, projectDir, decision, status, `${question.recommendation}\n\n${line}`);
    return `Marked ${decision} ${status}.`;
}
/**
 * The answers no agent has picked up: those whose decision is changed and not committed.
 */
export function newAnswers(workState, versionControl, projectDir) {
    const changed = new Set(changedRecords(workState, versionControl, projectDir));
    if (changed.size === 0) {
        return [];
    }
    const ids = new Set(workState.numberedFiles(projectDir).flatMap(({ id, file }) => (changed.has(file) ? [id] : [])));
    return workState.decisions(projectDir).flatMap(({ id, title, decision }) => {
        const answer = lastAnswer(decision);
        return ids.has(id) && answer !== undefined ? [{ id, question: title, answer }] : [];
    });
}
