export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Tasks_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Tasks_OneInputs */
/**
* | output |
* | --- |
* | "1 task" |
*
* @param {Monitor_Tasks_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_tasks_one: ((inputs?: Monitor_Tasks_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Tasks_OneInputs, {
    locale?: "en";
}, {}>;
