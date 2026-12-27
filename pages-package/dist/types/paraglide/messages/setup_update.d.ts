export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_UpdateInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_UpdateInputs */
/**
* | output |
* | --- |
* | "Update" |
*
* @param {Setup_UpdateInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_update: ((inputs?: Setup_UpdateInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_UpdateInputs, {
    locale?: "en";
}, {}>;
