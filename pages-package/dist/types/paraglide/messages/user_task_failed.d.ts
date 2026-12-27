export type LocalizedString = import('../runtime.js').LocalizedString;
export type User_Task_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} User_Task_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't mark the task as done." |
*
* @param {User_Task_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const user_task_failed: ((inputs?: User_Task_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<User_Task_FailedInputs, {
    locale?: "en";
}, {}>;
