export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Side_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Side_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't open a side chat. Try again." |
*
* @param {Owner_Side_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_side_failed_retry: ((inputs?: Owner_Side_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Side_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
