export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Repair_ConsequenceInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Repair_ConsequenceInputs */
/**
* | output |
* | --- |
* | "Manual changes to the files setup manages will be overwritten." |
*
* @param {Setup_Repair_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_repair_consequence: ((inputs?: Setup_Repair_ConsequenceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Repair_ConsequenceInputs, {
    locale?: "en";
}, {}>;
