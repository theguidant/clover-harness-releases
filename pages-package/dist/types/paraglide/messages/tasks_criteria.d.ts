export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_CriteriaInputs = {
    checked: NonNullable<unknown>;
    total: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ checked: NonNullable<unknown>, total: NonNullable<unknown> }} Tasks_CriteriaInputs */
/**
* | output |
* | --- |
* | "{checked} of {total} criteria met" |
*
* @param {Tasks_CriteriaInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_criteria: ((inputs: Tasks_CriteriaInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_CriteriaInputs, {
    locale?: "en";
}, {}>;
