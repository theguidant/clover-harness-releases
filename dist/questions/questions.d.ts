import { z } from "zod";
import type { Catalog } from "../catalog/catalog.js";
import { type AskedQuestion, type Question } from "../contracts/question.js";
import { Answers } from "../contracts/settings.js";
import type { Wiring } from "../wiring.js";
type Lists = Pick<Wiring, "agents">;
/** The setup questions, each with its choices and the answer it gets when none is given. */
export declare function questionsFor(catalog: Catalog, lists: Lists): Question[];
/**
 * The questions setup asks a person, at a terminal or through an agent in chat. The others take a default or an option, and
 * one with a single possible answer is not asked.
 */
export declare function askedQuestions(questions: readonly Question[]): AskedQuestion[];
/** The answer to a question asked of a person: one choice, or a list of choices. */
export declare const AskedAnswer: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
export type AskedAnswer = z.infer<typeof AskedAnswer>;
/** A setup question as a person or an agent reads it: its text, then each choice with what it means. */
export declare function questionLines(question: AskedQuestion): string[];
/** What an empty list of names reads as, and is typed as. */
export declare const NONE = "none";
/** One answer as a person reads it: one choice, a list, a number, or yes or no. */
export declare function shownAnswer(value: AnswerValue): string;
/** A list typed on one line, as an option or at a prompt: values separated by commas. */
export declare function listOf(text: string): string[];
/** One answer, of whatever kind its question takes. */
export declare const AnswerValue: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodNumber, z.ZodBoolean]>;
export type AnswerValue = z.infer<typeof AnswerValue>;
/** What was answered, by question name. A question that is not in it gets its default. */
export type Given = Readonly<Record<string, AnswerValue | undefined>>;
/** An answer typed as text, as an option: one choice, a list of choices or names, a whole number, or yes or no. */
export declare function readAnswer(question: Question, text: string): AnswerValue;
/** The answer to any question. Stops on an answer that is not of the kind the question takes. */
export declare function answerOf(question: Question, given: AnswerValue): AnswerValue;
/**
 * The full answers: what was given, and the default for the rest.
 * Stops on an answer that is not a choice, and on an answer to a question that does not exist.
 */
export declare function resolveAnswers(questions: readonly Question[], given: Given): Answers;
/** The answers of a project from another version, held against the questions of this one. */
export interface FittedAnswers {
    /** The stored answers that still stand. A question without one gets its default. */
    answers: Given;
    /** The questions the project had no answer to yet. */
    added: Question[];
    /** What a project answered that is no longer a choice, by question. */
    gone: {
        question: Question;
        values: string[];
    }[];
}
/**
 * The stored answers of a project, fitted to the questions of this version. A choice this version no longer has is left
 * out, so that it never stops an update; an answer with nothing left gets the default. An answer given now is not fitted:
 * a wrong one is refused.
 */
export declare function fitStored(questions: readonly Question[], stored: Given): FittedAnswers;
export {};
