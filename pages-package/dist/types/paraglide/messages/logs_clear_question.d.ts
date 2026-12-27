export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_Clear_QuestionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_Clear_QuestionInputs */
/**
* | output |
* | --- |
* | "Clear logs?" |
*
* @param {Logs_Clear_QuestionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_clear_question: ((inputs?: Logs_Clear_QuestionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_Clear_QuestionInputs, {
    locale?: "en";
}, {}>;
