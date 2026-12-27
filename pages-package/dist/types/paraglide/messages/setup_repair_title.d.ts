export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Repair_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Repair_TitleInputs */
/**
* | output |
* | --- |
* | "Repair setup?" |
*
* @param {Setup_Repair_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_repair_title: ((inputs?: Setup_Repair_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Repair_TitleInputs, {
    locale?: "en";
}, {}>;
