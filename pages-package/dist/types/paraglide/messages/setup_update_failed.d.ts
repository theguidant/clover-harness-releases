export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Update_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Update_FailedInputs */
/**
* | output |
* | --- |
* | "Update failed." |
*
* @param {Setup_Update_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_update_failed: ((inputs?: Setup_Update_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_FailedInputs, {
    locale?: "en";
}, {}>;
