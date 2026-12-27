export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_DecisionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_DecisionsInputs */
/**
* | output |
* | --- |
* | "Decisions" |
*
* @param {Work_DecisionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_decisions: ((inputs?: Work_DecisionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_DecisionsInputs, {
    locale?: "en";
}, {}>;
