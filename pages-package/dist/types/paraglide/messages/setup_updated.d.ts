export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_UpdatedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_UpdatedInputs */
/**
* | output |
* | --- |
* | "Harness updated." |
*
* @param {Setup_UpdatedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_updated: ((inputs?: Setup_UpdatedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_UpdatedInputs, {
    locale?: "en";
}, {}>;
