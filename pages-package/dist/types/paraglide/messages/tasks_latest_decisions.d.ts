export type LocalizedString = import('../runtime.js').LocalizedString;
export type Tasks_Latest_DecisionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Tasks_Latest_DecisionsInputs */
/**
* | output |
* | --- |
* | "Latest decisions" |
*
* @param {Tasks_Latest_DecisionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const tasks_latest_decisions: ((inputs?: Tasks_Latest_DecisionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_Latest_DecisionsInputs, {
    locale?: "en";
}, {}>;
