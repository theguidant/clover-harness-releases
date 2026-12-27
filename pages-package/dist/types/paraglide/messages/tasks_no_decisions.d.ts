export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_No_DecisionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Tasks_No_DecisionsInputs */
/**
* | output |
* | --- |
* | "No decisions yet." |
*
* @param {Tasks_No_DecisionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_no_decisions: ((inputs?: Tasks_No_DecisionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_No_DecisionsInputs, {
    locale?: "en";
}, {}>;
