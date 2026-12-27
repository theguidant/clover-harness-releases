export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_None_OpenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_None_OpenInputs */
/**
* | output |
* | --- |
* | "No work in progress" |
*
* @param {Monitor_None_OpenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_none_open: ((inputs?: Monitor_None_OpenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_None_OpenInputs, {
    locale?: "en";
}, {}>;
