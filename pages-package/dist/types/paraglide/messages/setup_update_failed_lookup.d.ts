export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Update_Failed_LookupInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Update_Failed_LookupInputs */
/**
* | output |
* | --- |
* | "Couldn't check for updates." |
*
* @param {Setup_Update_Failed_LookupInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_update_failed_lookup: ((inputs?: Setup_Update_Failed_LookupInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_Failed_LookupInputs, {
    locale?: "en";
}, {}>;
