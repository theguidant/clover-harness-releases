export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Attention_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Brief_Attention_OneInputs */
/**
* | output |
* | --- |
* | "1 thing needs you" |
*
* @param {Brief_Attention_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_attention_one: ((inputs?: Brief_Attention_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Attention_OneInputs, {
    locale?: "en";
}, {}>;
