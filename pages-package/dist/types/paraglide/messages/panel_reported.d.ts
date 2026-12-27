export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_ReportedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_ReportedInputs */
/**
* | output |
* | --- |
* | "Reported by agents" |
*
* @param {Panel_ReportedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_reported: ((inputs?: Panel_ReportedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_ReportedInputs, {
    locale?: "en";
}, {}>;
