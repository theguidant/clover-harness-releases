export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_QuestionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_QuestionsInputs */
/**
* | output |
* | --- |
* | "Questions and answers" |
*
* @param {Panel_QuestionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_questions: ((inputs?: Panel_QuestionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_QuestionsInputs, {
    locale?: "en";
}, {}>;
