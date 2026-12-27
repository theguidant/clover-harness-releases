export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_SubtasksInputs = {
    done: NonNullable<unknown>;
    total: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ done: NonNullable<unknown>, total: NonNullable<unknown> }} Tasks_SubtasksInputs */
/**
* | output |
* | --- |
* | "{done} of {total} subtasks done" |
*
* @param {Tasks_SubtasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_subtasks: ((inputs: Tasks_SubtasksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_SubtasksInputs, {
    locale?: "en";
}, {}>;
