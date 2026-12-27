export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Setup_OutputInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Setup_OutputInputs */
/**
* | output |
* | --- |
* | "Setup output" |
*
* @param {Panel_Setup_OutputInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_setup_output: ((inputs?: Panel_Setup_OutputInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Setup_OutputInputs, {
    locale?: "en";
}, {}>;
