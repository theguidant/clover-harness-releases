import type { OpenTaskQuestion } from "../printed.js";
import type { VersionControl } from "../version-control/version-control.js";
import type { WorkState } from "./work-state.js";
/** The questions on tasks that wait for the user (decision-179). */
export declare function openTaskQuestions(workState: WorkState, projectDir: string): OpenTaskQuestion[];
/** Answers a question on a task in the user's words, and keeps who gave the answer. */
export declare function answerTaskQuestion(workState: WorkState, program: string, projectDir: string, { question: id, answer, author }: {
    question: string;
    answer: string;
    author: string | undefined;
}): string;
/**
 * The answers on tasks that no agent has picked up: those the last commit of the task's file does not hold. The file may
 * have changed for another reason too, so the answers that were committed before are left out. A question can get another
 * answer later, which is new again.
 */
export declare function newTaskAnswers(workState: WorkState, versionControl: VersionControl, projectDir: string): {
    id: string;
    question: string;
    answer: string;
}[];
