export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_CorrectionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Brief_CorrectionsInputs */
/**
* | output |
* | --- |
* | "Corrections" |
*
* @param {Brief_CorrectionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_corrections: ((inputs?: Brief_CorrectionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_CorrectionsInputs, {
    locale?: "en";
}, {}>;
