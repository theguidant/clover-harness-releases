export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Attention_NoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Brief_Attention_NoneInputs */
/**
* | output |
* | --- |
* | "Nothing needs you" |
*
* @param {Brief_Attention_NoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_attention_none: ((inputs?: Brief_Attention_NoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Attention_NoneInputs, {
    locale?: "en";
}, {}>;
