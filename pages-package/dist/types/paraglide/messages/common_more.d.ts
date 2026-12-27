export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_MoreInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_MoreInputs */
/**
* | output |
* | --- |
* | "More" |
*
* @param {Common_MoreInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_more: ((inputs?: Common_MoreInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_MoreInputs, {
    locale?: "en";
}, {}>;
