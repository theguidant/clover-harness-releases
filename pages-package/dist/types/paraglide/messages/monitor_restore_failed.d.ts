export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Restore_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Restore_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn’t restore the work." |
*
* @param {Monitor_Restore_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_restore_failed: ((inputs?: Monitor_Restore_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Restore_FailedInputs, {
    locale?: "en";
}, {}>;
