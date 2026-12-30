const choice = (label, operation, id, text, fixed = {}, textNeeded = false) => ({
    label,
    operation,
    id,
    text,
    textNeeded,
    fixed,
});
/**
 * How each kind of need is answered, one entry per choice, in the order the pages show them. None where nothing answers it
 * but the agent going on. The one table of it: the pages' own words are tied to its labels by a test of theirs (TASK-124).
 */
export const ANSWERED_BY = {
    blocked: [],
    work: [
        choice("Done", "progress.finish", "id", "note", { by: "user", as: "done" }),
        choice("Failed", "progress.finish", "id", "note", { by: "user", as: "failed" }),
        choice("Cancelled", "progress.finish", "id", "note", { by: "user", as: "cancelled" }),
    ],
    check: [],
    question: [
        choice("Yes", "decisions.accept", "decision", "note"),
        choice("No", "decisions.reject", "decision", "note"),
        choice("Later", "decisions.defer", "decision", "note"),
    ],
    "task-question": [choice("Answer", "tasks.answer", "question", "answer", {}, true)],
    "user-task": [choice("Mark done", "tasks.done", "task", "note")],
    rule: [
        choice("Add to this project", "rules.accept", "decision", null, { for: "project" }),
        choice("Add to every project", "rules.accept", "decision", null, { for: "every-project" }),
        choice("Decline", "rules.reject", "decision", null),
    ],
    report: [choice("Confirm false alarm", "checks.settle", "id", null, { as: "wrong" }), choice("Dismiss report", "checks.settle", "id", null, { as: "right" })],
    "checks-change": [choice("Accept", "checks.accept", "change", null), choice("Decline", "checks.reject", "change", null)],
};
/** The states of a check that somebody has to look at. */
const WRONG = new Set(["broken", "slow", "noisy"]);
/** Whether a check needs somebody to look at it. */
export const isWrong = ({ status }) => WRONG.has(status);
/** What each piece of work stands inside: the work it is a part of, or the sub-agent that reported it. Work that stands by itself is not in it. */
export function holdersIn(works) {
    const known = new Map(works.map((work) => [work.id, work]));
    return new Map(works.flatMap(({ id, parent }) => {
        const holder = parent === null ? undefined : known.get(parent);
        return holder?.kind === "work" || holder?.kind === "sub-agent" ? [[id, holder]] : [];
    }));
}
/** Named work that can't go on without the user: its agent said so, finished its turn in the middle of it, or gave no sign of life for long. */
export function stuckIn(works) {
    const holders = holdersIn(works);
    return works.filter(({ id, kind, state, ended, dismissed, waitsFor }) => kind === "work" && ended === null && !dismissed && !holders.has(id) && (state === "stalled" || (state === "waiting" && waitsFor?.on !== "other")));
}
/** Everything in a project that waits for the user, what stops an agent first. A question they put off does not wait. */
export function needsOf({ sessions, works, checks, questions, taskQuestions, userTasks, proposals, checksChange }) {
    return [
        ...sessions.filter(({ signal }) => signal === "blocked").map((session) => ({ id: session.session, kind: "blocked", session })),
        ...stuckIn(works).map((work) => ({ id: work.id, kind: "work", work })),
        ...checks.filter(isWrong).map((check) => ({ id: check.name, kind: "check", check })),
        ...questions.filter(({ deferred }) => !deferred).map((question) => ({ id: question.id, kind: "question", question })),
        ...taskQuestions.map((question) => ({ id: question.id, kind: "task-question", question })),
        ...userTasks.map((task) => ({ id: task.id, kind: "user-task", task })),
        ...proposals.map((proposal) => ({ id: proposal.id, kind: "rule", proposal })),
        ...checks.flatMap(({ reported }) => reported).map((report) => ({ id: report.id, kind: "report", report })),
        ...(checksChange === null ? [] : [{ id: checksChange.id, kind: "checks-change", change: checksChange }]),
    ];
}
