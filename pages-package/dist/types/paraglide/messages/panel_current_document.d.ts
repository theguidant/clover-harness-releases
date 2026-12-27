export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Current_DocumentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Current_DocumentInputs */
/**
* | output |
* | --- |
* | "Current document" |
*
* @param {Panel_Current_DocumentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_current_document: ((inputs?: Panel_Current_DocumentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Current_DocumentInputs, {
    locale?: "en";
}, {}>;
