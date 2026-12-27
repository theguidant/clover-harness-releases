export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_No_TasksInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_No_TasksInputs */
/**
* | output |
* | --- |
* | "No tasks." |
*
* @param {Work_No_TasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_no_tasks: ((inputs?: Work_No_TasksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_No_TasksInputs, {
    locale?: "en";
}, {}>;
