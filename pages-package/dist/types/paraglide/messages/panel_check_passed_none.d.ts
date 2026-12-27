export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Check_Passed_NoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Check_Passed_NoneInputs */
/**
* | output |
* | --- |
* | "None. The check passed." |
*
* @param {Panel_Check_Passed_NoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_check_passed_none: ((inputs?: Panel_Check_Passed_NoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Check_Passed_NoneInputs, {
    locale?: "en";
}, {}>;
