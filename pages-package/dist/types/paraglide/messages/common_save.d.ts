export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_SaveInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_SaveInputs */
/**
* | output |
* | --- |
* | "Save" |
*
* @param {Common_SaveInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_save: ((inputs?: Common_SaveInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_SaveInputs, {
    locale?: "en";
}, {}>;
