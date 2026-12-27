export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_QuestionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_QuestionInputs */
/**
* | output |
* | --- |
* | "Question" |
*
* @param {Now_QuestionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_question: ((inputs?: Now_QuestionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_QuestionInputs, {
    locale?: "en";
}, {}>;
