export type LocalizedString = import('../runtime.js').LocalizedString;
export type User_Task_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} User_Task_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't mark the task as done. Try again." |
*
* @param {User_Task_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const user_task_failed_retry: ((inputs?: User_Task_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<User_Task_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
