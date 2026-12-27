export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_CancelInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_CancelInputs */
/**
* | output |
* | --- |
* | "Cancel" |
*
* @param {Common_CancelInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_cancel: ((inputs?: Common_CancelInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_CancelInputs, {
    locale?: "en";
}, {}>;
