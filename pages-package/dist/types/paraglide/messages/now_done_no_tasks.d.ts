export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Done_No_TasksInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Done_No_TasksInputs */
/**
* | output |
* | --- |
* | "No tasks completed today." |
*
* @param {Now_Done_No_TasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_done_no_tasks: ((inputs?: Now_Done_No_TasksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Done_No_TasksInputs, {
    locale?: "en";
}, {}>;
