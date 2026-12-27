export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Needed_ByInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Needed_ByInputs */
/**
* | output |
* | --- |
* | "Needed by" |
*
* @param {Panel_Needed_ByInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_needed_by: ((inputs?: Panel_Needed_ByInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Needed_ByInputs, {
    locale?: "en";
}, {}>;
