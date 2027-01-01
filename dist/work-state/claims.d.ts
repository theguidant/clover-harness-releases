import type { Wiring } from "../wiring.js";
import type { Ran } from "../tools/run.js";
import type { TaskState } from "./work-state.js";
/** Who runs a command of the work state's tool for an agent: its session, and the machine the session runs on. */
export interface Runner {
    session: string;
    machine: string;
}
/** The claims among a task's comments, in the order they were written, each with the comment's time. */
export declare function claimsIn<Time extends string | null>(comments: readonly {
    text: string;
    time: Time;
}[]): (Runner & {
    time: Time;
})[];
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
export declare function runForSession({ workState, versionControl }: Pick<Wiring, "workState" | "versionControl">, program: string, projectDir: string, args: readonly string[], runner: Runner & {
    continues: readonly string[];
}, { run, owners, testFiles, notYetChecked }: {
    run: () => Ran;
    owners: () => string[];
    testFiles: readonly string[];
    notYetChecked: (task: TaskState) => string | undefined;
}): {
    refused: string;
} | {
    ran: Ran;
    report?: string;
};
