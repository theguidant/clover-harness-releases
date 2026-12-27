export type LocalizedString = import('../runtime.js').LocalizedString;
export type User_Task_MarkInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} User_Task_MarkInputs */
/**
* | output |
* | --- |
* | "Mark done" |
*
* @param {User_Task_MarkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const user_task_mark: ((inputs?: User_Task_MarkInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<User_Task_MarkInputs, {
    locale?: "en";
}, {}>;
