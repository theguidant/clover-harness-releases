export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_SummaryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_SummaryInputs */
/**
* | output |
* | --- |
* | "Summary" |
*
* @param {Panel_SummaryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_summary: ((inputs?: Panel_SummaryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_SummaryInputs, {
    locale?: "en";
}, {}>;
