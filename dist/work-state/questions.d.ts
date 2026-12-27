import type { OpenQuestion } from "../printed.js";
import type { VersionControl } from "../version-control/version-control.js";
import { type WorkState } from "./work-state.js";
/** What the user can answer to a question: the status its decision gets, and the word the answer is written with. */
declare const ANSWERS: {
    readonly accept: {
        readonly status: "accepted";
        readonly word: "yes";
    };
    readonly reject: {
        readonly status: "rejected";
        readonly word: "no";
    };
    readonly defer: {
        readonly status: "deferred";
        readonly word: "later";
    };
};
export type QuestionAnswer = keyof typeof ANSWERS;
/**
 * The questions that wait for the user, each a decision proposed and not answered, or put off (decision-152). A rule
 * proposed for the project is none: its answer also changes the rules file, so it has its own list.
 */
export declare function openQuestions(workState: WorkState, projectDir: string): OpenQuestion[];
/** Answers a question: gives its decision the status, and keeps the day and the note below what was recommended. */
export declare function answerQuestion(workState: WorkState, program: string, projectDir: string, { decision, answer, note, day }: {
    decision: string;
    answer: QuestionAnswer;
    note: string | undefined;
    day: string;
}): string;
/**
 * The answers no agent has picked up: those whose decision is changed and not committed.
 */
export declare function newAnswers(workState: WorkState, versionControl: VersionControl, projectDir: string): {
    id: string;
    question: string;
    answer: string;
}[];
export {};
