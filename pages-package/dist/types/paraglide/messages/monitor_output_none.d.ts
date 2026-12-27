export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Output_NoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Output_NoneInputs */
/**
* | output |
* | --- |
* | "No output yet." |
*
* @param {Monitor_Output_NoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_output_none: ((inputs?: Monitor_Output_NoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Output_NoneInputs, {
    locale?: "en";
}, {}>;
