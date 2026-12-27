export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Moment_Before_DoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Moment_Before_DoneInputs */
/**
* | output |
* | --- |
* | "Before Done" |
*
* @param {Words_Moment_Before_DoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_moment_before_done: ((inputs?: Words_Moment_Before_DoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Moment_Before_DoneInputs, {
    locale?: "en";
}, {}>;
