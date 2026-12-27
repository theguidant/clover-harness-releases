export type LocalizedString = import('../runtime.js').LocalizedString;
export type Task_Question_SendInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Task_Question_SendInputs */
/**
* | output |
* | --- |
* | "Answer" |
*
* @param {Task_Question_SendInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const task_question_send: ((inputs?: Task_Question_SendInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Task_Question_SendInputs, {
    locale?: "en";
}, {}>;
