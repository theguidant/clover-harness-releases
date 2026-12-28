import type { VersionControl } from "../version-control/version-control.js";
import type { WorkState } from "./work-state.js";
/** The label of a task only the user can do. The user's name as its owner would not tell: agents work on tasks in that name too. */
export declare const USER_TASK_LABEL = "for-user";
/** Whether only the user can do the task (decision-168). */
export declare function isUserTask({ labels }: {
    labels: readonly string[];
}): boolean;
/** The tasks that wait for the user, in the order of their numbers, with when each was made. */
export declare function openUserTasks(workState: WorkState, projectDir: string): {
    id: string;
    title: string;
    created: string | null;
}[];
/** Marks a task of the user done, on their word, and keeps the day and what they said as a comment. */
export declare function finishUserTask(workState: WorkState, program: string, projectDir: string, { task, note, day, author }: {
    task: string;
    note: string | undefined;
    day: string;
    author: string | undefined;
}): string;
/** The tasks the user finished and no agent has picked up, each with the user's note when there is one. */
export declare function finishedUserTasks(workState: WorkState, versionControl: VersionControl, projectDir: string): {
    id: string;
    title: string;
    note?: string;
}[];
