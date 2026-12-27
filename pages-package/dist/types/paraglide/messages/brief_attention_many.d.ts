export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Attention_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Brief_Attention_ManyInputs */
/**
* | output |
* | --- |
* | "{count} things need you" |
*
* @param {Brief_Attention_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_attention_many: ((inputs: Brief_Attention_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Attention_ManyInputs, {
    locale?: "en";
}, {}>;
