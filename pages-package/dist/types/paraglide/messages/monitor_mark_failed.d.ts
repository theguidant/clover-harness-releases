export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Mark_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Mark_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn’t update the status." |
*
* @param {Monitor_Mark_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_mark_failed: ((inputs?: Monitor_Mark_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Mark_FailedInputs, {
    locale?: "en";
}, {}>;
