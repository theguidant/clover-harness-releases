export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Filter_Not_PassedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Filter_Not_PassedInputs */
/**
* | output |
* | --- |
* | "Not passed" |
*
* @param {Panel_Filter_Not_PassedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_filter_not_passed: ((inputs?: Panel_Filter_Not_PassedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Filter_Not_PassedInputs, {
    locale?: "en";
}, {}>;
