export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Work_GoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Work_GoneInputs */
/**
* | output |
* | --- |
* | "Work not found" |
*
* @param {Panel_Work_GoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_work_gone: ((inputs?: Panel_Work_GoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Work_GoneInputs, {
    locale?: "en";
}, {}>;
