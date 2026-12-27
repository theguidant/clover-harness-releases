export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Reported_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Reported_HelpInputs */
/**
* | output |
* | --- |
* | "A report counts as a false alarm after you confirm it." |
*
* @param {Panel_Reported_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_reported_help: ((inputs?: Panel_Reported_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Reported_HelpInputs, {
    locale?: "en";
}, {}>;
