export type LocalizedString = import('../runtime.js').LocalizedString;
export type User_Task_DoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} User_Task_DoneInputs */
/**
* | output |
* | --- |
* | "Task marked as done." |
*
* @param {User_Task_DoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const user_task_done: ((inputs?: User_Task_DoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<User_Task_DoneInputs, {
    locale?: "en";
}, {}>;
