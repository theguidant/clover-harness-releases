export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_AddingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_AddingInputs */
/**
* | output |
* | --- |
* | "Adding…" |
*
* @param {Common_AddingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_adding: ((inputs?: Common_AddingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_AddingInputs, {
    locale?: "en";
}, {}>;
