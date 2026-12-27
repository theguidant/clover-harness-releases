export type LocalizedString = import('../runtime.js').LocalizedString;
export type User_Task_NoteInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} User_Task_NoteInputs */
/**
* | output |
* | --- |
* | "Note for the agent (optional)" |
*
* @param {User_Task_NoteInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const user_task_note: ((inputs?: User_Task_NoteInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<User_Task_NoteInputs, {
    locale?: "en";
}, {}>;
