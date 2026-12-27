export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Mark_AsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Mark_AsInputs */
/**
* | output |
* | --- |
* | "Mark as" |
*
* @param {Monitor_Mark_AsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_mark_as: ((inputs?: Monitor_Mark_AsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Mark_AsInputs, {
    locale?: "en";
}, {}>;
