export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_OutputInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_OutputInputs */
/**
* | output |
* | --- |
* | "Output" |
*
* @param {Monitor_OutputInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_output: ((inputs?: Monitor_OutputInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_OutputInputs, {
    locale?: "en";
}, {}>;
