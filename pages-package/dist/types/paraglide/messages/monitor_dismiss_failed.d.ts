export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Dismiss_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Dismiss_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn’t dismiss the work." |
*
* @param {Monitor_Dismiss_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_dismiss_failed: ((inputs?: Monitor_Dismiss_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Dismiss_FailedInputs, {
    locale?: "en";
}, {}>;
