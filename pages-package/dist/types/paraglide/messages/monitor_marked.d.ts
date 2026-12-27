export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_MarkedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_MarkedInputs */
/**
* | output |
* | --- |
* | "Status updated." |
*
* @param {Monitor_MarkedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_marked: ((inputs?: Monitor_MarkedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_MarkedInputs, {
    locale?: "en";
}, {}>;
