export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_ReportInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_ReportInputs */
/**
* | output |
* | --- |
* | "Possible false alarm" |
*
* @param {Now_ReportInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_report: ((inputs?: Now_ReportInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_ReportInputs, {
    locale?: "en";
}, {}>;
