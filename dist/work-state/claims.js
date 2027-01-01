import { closingRefusal } from "./done-gate.js";
import { endReport, startedWithText } from "./end-report.js";
import { putOffRefusal } from "./put-off.js";
import { uncoveredRefusal } from "./source-items.js";
/** The comment that says which session holds a task (decision-128), naming the session and the machine as decision-78 does. */
function claimText({ session, machine }, referencesBefore) {
    const before = referencesBefore === 0 ? "" : `, with ${String(referencesBefore)} earlier reference${referencesBefore === 1 ? "" : "s"}`;
    return `Claimed by session ${session} on ${machine}${before}.`;
}
/** A claim comment, read back. */
const CLAIM = /^Claimed by session (\S+) on (\S+?)(?:, with (\d+) earlier references?)?\.$/;
/** The claims among a task's comments, in the order they were written, each with the comment's time. */
export function claimsIn(comments) {
    return comments.flatMap(({ text, time }) => {
        const [, session, machine] = CLAIM.exec(text) ?? [];
        return session === undefined || machine === undefined ? [] : [{ session, machine, time }];
    });
}
/** The claims on a task, in the order they were written, each with its time in ISO form. */
const claimsOn = (state) => claimsIn(state.comments);
/**
 * Whether a reference was added since the task was started, so that it can point to the result: a plan the task was made
 * with does not. The first claim says how many the task had then. A task nobody claimed was not started, so none counts.
 */
function gotReference(state) {
    const first = state.comments.map(({ text }) => CLAIM.exec(text)).find((claim) => claim !== null);
    return first !== undefined && state.references > Number(first[3] ?? 0);
}
/** The session that holds a task: the one that wrote its last claim. Nothing when the task is not in progress, or has no claim. */
function holderOf(state) {
    return state.inProgress ? claimsOn(state).at(-1) : undefined;
}
/**
 * The agent's sessions that worked on a task, each with the time from which its log lines count: its first claim on the
 * task. The session that marks it Done counts in full when it never claimed it.
 */
function sessionsOn(state, runner) {
    const sessions = new Map([[runner.session, -Infinity]]);
    for (const { session, time } of claimsOn(state).toReversed()) {
        sessions.set(session, Date.parse(time));
    }
    return sessions;
}
/** Puts whoever works on a task now among its owners. Those there before stay: another user or model worked on it too. */
function keepOwners(workState, program, projectDir, task, { owners }, now) {
    const all = [...new Set([...owners, ...now])];
    if (all.length > owners.length) {
        workState.setOwners(program, projectDir, task, all);
    }
}
/**
 * Runs the work state's tool for an agent's session, keeps the claims on tasks (decision-128) and builds the end report
 * of a task the run marks Done (decision-133). A run that changes the status of a task another session holds is refused
 * before it starts, and so is one that marks a task Done before it has what decision-78 asks. After a run that leaves a task in progress, a claim names this session, unless its last claim already
 * does. After a run that marks a task Done, the end report is added to its final summary and given back to be shown.
 * The first claim comes after a comment that keeps the task's criteria as they are then, so the end report can list those
 * changed later (TASK-134). A run that adds comments putting work off with no task named is refused before it starts, and
 * so is one that starts a task or marks it Done while an item of its source is covered by no criterion (TASK-135).
 * Any other run goes through as it is. `testFiles` are the patterns of the files that hold tests, for the end report.
 * `owners` are the user and the agent, who both runs put among the task's owners (decision-78).
 * `notYetChecked` says which checks a task still has to pass before it is Done, or nothing when it passed them all.
 * The user is never refused: a run from a terminal has no agent's session and does not come here.
 */
export function runForSession({ workState, versionControl }, program, projectDir, args, runner, { run, owners, testFiles, notYetChecked }) {
    const number = workState.taskNumber(projectDir);
    const putOff = putOffRefusal(workState.addedComments(args), number.inText, number.example);
    if (putOff !== undefined) {
        return { refused: putOff };
    }
    const task = workState.statusChangeOf(args);
    if (task === undefined) {
        return { ran: run() };
    }
    const before = workState.taskState(program, projectDir, task);
    const holder = holderOf(before);
    if (holder !== undefined && holder.session !== runner.session && !runner.continues.includes(holder.session)) {
        return {
            refused: `The task ${task} is in progress in another session, ${holder.session} on ${holder.machine}. Leave its status to that session and choose another task, or ask the user: the user can change it by running the same command in a terminal.`,
        };
    }
    const closing = workState.closingOf(args);
    const uncovered = before.done || (closing === undefined && workState.startingOf(args) === undefined)
        ? undefined
        : uncoveredRefusal(before, workState.addedComments(args), workState.closingOptions.comment);
    if (uncovered !== undefined) {
        return { refused: uncovered };
    }
    const refusal = closing === undefined || before.done ? undefined : (closingRefusal(versionControl, projectDir, { ...before, has: { ...before.has, references: gotReference(before) } }, closing, workState.closingOptions) ?? notYetChecked(before));
    if (refusal !== undefined) {
        return { refused: refusal };
    }
    const ran = run();
    if (ran.status !== 0) {
        return { ran };
    }
    const after = workState.taskState(program, projectDir, task);
    if (after.inProgress && holderOf(after)?.session !== runner.session) {
        if (claimsOn(before).length === 0 && after.criteria.length > 0) {
            workState.comment(program, projectDir, task, startedWithText(after.criteria));
        }
        workState.comment(program, projectDir, task, claimText(runner, claimsOn(before).length === 0 ? before.references : 0));
    }
    if (after.inProgress || (after.done && !before.done)) {
        keepOwners(workState, program, projectDir, task, after, owners());
    }
    if (before.done || !after.done) {
        return { ran };
    }
    const report = endReport(versionControl, projectDir, after, sessionsOn(after, runner), testFiles);
    workState.appendSummary(program, projectDir, task, report);
    return { ran, report };
}
