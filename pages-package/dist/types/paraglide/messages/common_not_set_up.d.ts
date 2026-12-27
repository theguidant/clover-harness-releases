export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_Not_Set_UpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_Not_Set_UpInputs */
/**
* | output |
* | --- |
* | "Not set up" |
*
* @param {Common_Not_Set_UpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_not_set_up: ((inputs?: Common_Not_Set_UpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Not_Set_UpInputs, {
    locale?: "en";
}, {}>;
