export type LocalizedString = import('../runtime.js').LocalizedString;
export type Question_SavedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Question_SavedInputs */
/**
* | output |
* | --- |
* | "Answer saved." |
*
* @param {Question_SavedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const question_saved: ((inputs?: Question_SavedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Question_SavedInputs, {
    locale?: "en";
}, {}>;
