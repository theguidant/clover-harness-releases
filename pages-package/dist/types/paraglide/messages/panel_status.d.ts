export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_StatusInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_StatusInputs */
/**
* | output |
* | --- |
* | "Status" |
*
* @param {Panel_StatusInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_status: ((inputs?: Panel_StatusInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_StatusInputs, {
    locale?: "en";
}, {}>;
