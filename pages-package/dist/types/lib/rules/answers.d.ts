import type { AnsweredQuestion, AnswerValue } from "../harness/types.ts";
/** An answer while it is being edited. A count, a list of names and a list of commands are kept as typed. */
export type Editing = string | boolean | string[];
/** An answer as it is edited: typed answers as text, the rest as they are. */
export declare function editing({ answer, current }: AnsweredQuestion): Editing;
/** An edited answer as setup takes it. A list typed on one line is separated by commas, as at setup's own prompt. */
export declare function answerOf({ answer }: AnsweredQuestion, value: Editing): AnswerValue;
/** Whether a question leaves something to choose: not when each of its choices is always on. */
export declare const isOpen: (question: AnsweredQuestion) => boolean;
