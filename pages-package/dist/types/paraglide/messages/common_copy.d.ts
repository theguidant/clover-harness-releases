export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_CopyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_CopyInputs */
/**
* | output |
* | --- |
* | "Copy" |
*
* @param {Common_CopyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_copy: ((inputs?: Common_CopyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_CopyInputs, {
    locale?: "en";
}, {}>;
