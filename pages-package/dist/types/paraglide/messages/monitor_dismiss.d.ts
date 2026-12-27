export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_DismissInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_DismissInputs */
/**
* | output |
* | --- |
* | "Dismiss" |
*
* @param {Monitor_DismissInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_dismiss: ((inputs?: Monitor_DismissInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_DismissInputs, {
    locale?: "en";
}, {}>;
