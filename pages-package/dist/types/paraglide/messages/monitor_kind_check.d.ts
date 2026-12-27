export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Kind_CheckInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Kind_CheckInputs */
/**
* | output |
* | --- |
* | "Harness check" |
*
* @param {Monitor_Kind_CheckInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_kind_check: ((inputs?: Monitor_Kind_CheckInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_CheckInputs, {
    locale?: "en";
}, {}>;
