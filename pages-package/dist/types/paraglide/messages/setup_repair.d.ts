export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_RepairInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_RepairInputs */
/**
* | output |
* | --- |
* | "Repair" |
*
* @param {Setup_RepairInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_repair: ((inputs?: Setup_RepairInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_RepairInputs, {
    locale?: "en";
}, {}>;
