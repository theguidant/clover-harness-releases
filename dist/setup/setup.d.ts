import { z } from "zod";
import { Question, type AskedQuestion } from "../contracts/question.js";
import type { Harness } from "../package.js";
import { type AskedAnswer, type Given } from "../questions/questions.js";
import type { Wiring } from "../wiring.js";
/** What the person or agent running setup asks for. */
export interface SetupRequest {
    /** Answers given now, by question name. */
    given: Given;
    /** True when an answer of a project that is already set up may change. */
    change: boolean;
    /** True when a change to the project's own checks may be taken in. */
    changeChecks: boolean;
}
export declare const SetupReport: z.ZodObject<{
    changes: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        change: z.ZodEnum<{
            created: "created";
            updated: "updated";
            repaired: "repaired";
            removed: "removed";
        }>;
    }, z.core.$strip>>;
    alsoDone: z.ZodArray<z.ZodString>;
    cannotExpress: z.ZodArray<z.ZodString>;
    notes: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type SetupReport = z.infer<typeof SetupReport>;
/**
 * The questions a person should be asked: none once the project is set up, unless an answer may change
 * and the command gives none, as `git config` changes the one value it is given.
 * A question already answered is not asked.
 */
export declare function openQuestions(projectDir: string, harness: Harness, wiring: Wiring, { given, change }: SetupRequest): {
    question: AskedQuestion;
    current: AskedAnswer;
}[];
/**
 * Brings the project to the state its answers describe, and changes nothing that is already right.
 * A missing file is created, a file that differs is put right, a file that is no longer needed is removed.
 * In a file the project also writes in, only the harness's part is touched.
 * What must hold besides the files, such as git's hooks being installed, is put right after the files.
 * Setup writes nothing when a file is in the way or cannot be read, or when it can see beforehand
 * that something is wrong that only a person can put right.
 * The answers are given on the first run. After that they change only when the request says so.
 * The project's own checks are the ones its file holds. A file that holds other checks than the last setup took in
 * stops setup, unless the request says the change may be taken in.
 */
export declare function setup(projectDir: string, harness: Harness, wiring: Wiring, request?: SetupRequest): SetupReport;
/** A setup question with the project's answer to it. */
export declare const AnsweredQuestion: z.ZodIntersection<z.ZodDiscriminatedUnion<[z.ZodObject<{
    answer: z.ZodLiteral<"choices">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"one">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    default: z.ZodString;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"switches">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        about: z.ZodString;
        partOf: z.ZodOptional<z.ZodString>;
        needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    within: z.ZodOptional<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"count">;
    default: z.ZodInt;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"yes-no">;
    default: z.ZodBoolean;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"names">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"commands">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"repository">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "answer">, z.ZodObject<{
    current: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodNumber, z.ZodBoolean]>;
}, z.core.$strip>>;
export type AnsweredQuestion = z.infer<typeof AnsweredQuestion>;
/**
 * Each setup question with the project's answer: the one it gave, or the default for a question added since it was set up.
 * Nothing when the project is not set up, and why not when its settings do not count.
 */
export declare function answeredQuestions(projectDir: string, questions: readonly Question[]): {
    answered: AnsweredQuestion[] | undefined;
    problem: string | undefined;
};
