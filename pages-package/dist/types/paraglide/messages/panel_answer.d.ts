export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_AnswerInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_AnswerInputs */
/**
* | output |
* | --- |
* | "Answer" |
*
* @param {Panel_AnswerInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_answer: ((inputs?: Panel_AnswerInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_AnswerInputs, {
    locale?: "en";
}, {}>;
