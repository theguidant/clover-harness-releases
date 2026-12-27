export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Task_QuestionInputs = {
    task: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ task: NonNullable<unknown> }} Now_Task_QuestionInputs */
/**
* | output |
* | --- |
* | "Question on {task}" |
*
* @param {Now_Task_QuestionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_task_question: ((inputs: Now_Task_QuestionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Task_QuestionInputs, {
    locale?: "en";
}, {}>;
