export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Not_TestedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Not_TestedInputs */
/**
* | output |
* | --- |
* | "Not tested on a failing example yet." |
*
* @param {Panel_Not_TestedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_not_tested: ((inputs?: Panel_Not_TestedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Not_TestedInputs, {
    locale?: "en";
}, {}>;
