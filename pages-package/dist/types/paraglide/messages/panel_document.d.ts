export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_DocumentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_DocumentInputs */
/**
* | output |
* | --- |
* | "Document" |
*
* @param {Panel_DocumentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_document: ((inputs?: Panel_DocumentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_DocumentInputs, {
    locale?: "en";
}, {}>;
