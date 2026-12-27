export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_CompleteInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_CompleteInputs */
/**
* | output |
* | --- |
* | "Setup complete." |
*
* @param {Setup_CompleteInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_complete: ((inputs?: Setup_CompleteInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_CompleteInputs, {
    locale?: "en";
}, {}>;
