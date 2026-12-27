export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_CheckInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_CheckInputs */
/**
* | output |
* | --- |
* | "Check" |
*
* @param {Common_CheckInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_check: ((inputs?: Common_CheckInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_CheckInputs, {
    locale?: "en";
}, {}>;
