export type LocalizedString = import('../runtime.js').LocalizedString;
export type Task_Question_AnswerInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Task_Question_AnswerInputs */
/**
* | output |
* | --- |
* | "Your answer" |
*
* @param {Task_Question_AnswerInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const task_question_answer: ((inputs?: Task_Question_AnswerInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Task_Question_AnswerInputs, {
    locale?: "en";
}, {}>;
