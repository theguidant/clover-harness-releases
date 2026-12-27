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
export function needsOf({ sessions, works, checks, questions, taskQuestions, userTasks, proposals }) {
    return [
        ...sessions.filter(({ signal }) => signal === "blocked").map((session) => ({ id: session.session, kind: "blocked", session })),
        ...stuckIn(works).map((work) => ({ id: work.id, kind: "work", work })),
        ...checks.filter(isWrong).map((check) => ({ id: check.name, kind: "check", check })),
        ...questions.filter(({ deferred }) => !deferred).map((question) => ({ id: question.id, kind: "question", question })),
        ...taskQuestions.map((question) => ({ id: question.id, kind: "task-question", question })),
        ...userTasks.map((task) => ({ id: task.id, kind: "user-task", task })),
        ...proposals.map((proposal) => ({ id: proposal.id, kind: "rule", proposal })),
        ...checks.flatMap(({ reported }) => reported).map((report) => ({ id: report.id, kind: "report", report })),
    ];
}
