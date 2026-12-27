import * as z from "zod";
import { type CheckContext } from "../checks/check.js";
import type { TaskState } from "../work-state/work-state.js";
/** The task as the checks need it: its number and its comments. */
type Task = Pick<TaskState, "id" | "comments">;
/** What came of the checks before a task is Done: whether it may be marked Done, and what to say. */
export declare const BeforeDone: z.ZodObject<{
    passed: z.ZodBoolean;
    lines: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
type BeforeDone = z.infer<typeof BeforeDone>;
/**
 * Why a task may not be marked Done yet: a check that runs before that has not passed on the files of its commits as they
 * are now. Nothing when every one passed or none is on, and in a project whose setup is not right, which its other checks tell.
 */
export declare function notYetChecked(projectDir: string, task: Task, context: CheckContext): string | undefined;
/** Who runs the checks, for the log. */
type MadeBy = {
    agent: string;
    session?: string;
} | undefined;
/**
 * Runs every check that is on before a task is Done on the whole project, for a version or a release. One that passed on the
 * same files is not run again. A check that judges what one task wrote has nothing to judge here.
 */
export declare function runOnProject(projectDir: string, context: CheckContext, madeBy: MadeBy): BeforeDone;
/**
 * Runs the checks a task has to pass before it is Done, each on the files of its commits that it reads, and with the lines
 * those commits wrote. One that passed on them as they are now is not run again. Each run is logged under the task.
 */
export declare function runBeforeDone(projectDir: string, task: Task, context: CheckContext, madeBy: MadeBy): BeforeDone;
export {};
