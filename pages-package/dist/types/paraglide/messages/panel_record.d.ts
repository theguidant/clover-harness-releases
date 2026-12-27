export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_RecordInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_RecordInputs */
/**
* | output |
* | --- |
* | "Record" |
*
* @param {Panel_RecordInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_record: ((inputs?: Panel_RecordInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_RecordInputs, {
    locale?: "en";
}, {}>;
