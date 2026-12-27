export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Hide_DismissedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Hide_DismissedInputs */
/**
* | output |
* | --- |
* | "Hide dismissed" |
*
* @param {Monitor_Hide_DismissedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_hide_dismissed: ((inputs?: Monitor_Hide_DismissedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Hide_DismissedInputs, {
    locale?: "en";
}, {}>;
