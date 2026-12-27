import * as z from "zod";
/** The moments a check can run at, in the order they happen. Agents have their own names for them. */
export const Moment = z.enum([
    "session-start",
    "each-prompt",
    "before-action",
    "after-edit",
    "on-finish",
    "at-commit",
    "commit-message",
    "before-done",
    "at-push",
    "on-build-server",
]);
/** What the harness says to a moment's name it does not know. */
export function noSuchMoment(name) {
    return `The harness has no moment "${name}".`;
}
/**
 * What holds for each moment. Who starts it: the agent as it works, git at a commit, the harness
 * before a task is marked Done, or the build server. Whether a check can stop the work there: only before an action, when the agent
 * finishes, at a commit, on its message, before a task is marked Done or on the build server.
 * A push is never stopped: what runs there copies work elsewhere, and the work is not wrong when the copy fails.
 * And its time budget (decision-67): the time a check's run may take there on average, the time limit of every check at that moment.
 * The budgets were measured on this repository's log of 3,920 runs on 2026-12-20: each is a round number above its slowest
 * check's slowest run, or above the mean of the test runs at the finish and at a commit. The build server runs the commit's checks, so it has the commit's.
 * A push's budget is my own pick: at the 4 seconds an issue took on 2026-12-22, room for 30 changed tasks. The mirror stops
 * writing there, and the next push goes on.
 * The budget before Done is my own pick too, for checks too slow for a commit: a run of mutation testing on one function of this
 * repository took 6 minutes on 2026-12-24, 4 of them its first run of every test.
 */
const MOMENTS = {
    "session-start": { startedBy: "agent", canBlock: false, budgetMs: 2_000 },
    "each-prompt": { startedBy: "agent", canBlock: false, budgetMs: 1_000 },
    "before-action": { startedBy: "agent", canBlock: true, budgetMs: 1_000 },
    "after-edit": { startedBy: "agent", canBlock: false, budgetMs: 1_000 },
    "on-finish": { startedBy: "agent", canBlock: true, budgetMs: 60_000 },
    "at-commit": { startedBy: "git", canBlock: true, budgetMs: 60_000 },
    "commit-message": { startedBy: "git", canBlock: true, budgetMs: 1_000 },
    "before-done": { startedBy: "harness", canBlock: true, budgetMs: 600_000 },
    // The git host waits for the push meanwhile. GitHub hung up on one that took two minutes.
    "at-push": { startedBy: "git", canBlock: false, budgetMs: 60_000 },
    "on-build-server": { startedBy: "build-server", canBlock: true, budgetMs: 60_000 },
};
/** The time a check's run may take at the moment on average: the time limit of every check there (decisions 67 and 122). */
export function budgetAt(moment) {
    return MOMENTS[moment].budgetMs;
}
/** Whether a check can stop the work at the moment. */
export function canBlockAt(moment) {
    return MOMENTS[moment].canBlock;
}
/**
 * The moment before an action comes at every tool call, the others once per edit, once a turn or less often.
 * So a run there is logged only when the check did not let the action through, and a hook that fails there leaves the agent unable to act.
 */
export function atEveryToolCall(moment) {
    return moment === "before-action";
}
/** An agent's hooks cover the moments the agent starts. Git's hooks cover the ones git starts. */
export function startedBy(moment) {
    return MOMENTS[moment].startedBy;
}
