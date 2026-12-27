export type LocalizedString = import('../runtime.js').LocalizedString;
export type Question_LaterInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Question_LaterInputs */
/**
* | output |
* | --- |
* | "Later" |
*
* @param {Question_LaterInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const question_later: ((inputs?: Question_LaterInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Question_LaterInputs, {
    locale?: "en";
}, {}>;
