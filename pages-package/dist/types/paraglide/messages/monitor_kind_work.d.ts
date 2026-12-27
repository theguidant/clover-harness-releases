export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Kind_WorkInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Kind_WorkInputs */
/**
* | output |
* | --- |
* | "Steps" |
*
* @param {Monitor_Kind_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_kind_work: ((inputs?: Monitor_Kind_WorkInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_WorkInputs, {
    locale?: "en";
}, {}>;
