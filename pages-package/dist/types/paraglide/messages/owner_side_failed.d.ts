export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Side_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Side_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't open a side chat." |
*
* @param {Owner_Side_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_side_failed: ((inputs?: Owner_Side_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Side_FailedInputs, {
    locale?: "en";
}, {}>;
