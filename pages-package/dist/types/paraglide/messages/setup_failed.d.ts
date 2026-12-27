export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_FailedInputs */
/**
* | output |
* | --- |
* | "Setup failed." |
*
* @param {Setup_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_failed: ((inputs?: Setup_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_FailedInputs, {
    locale?: "en";
}, {}>;
