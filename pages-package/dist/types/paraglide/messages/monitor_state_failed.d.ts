export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_FailedInputs */
/**
* | output |
* | --- |
* | "Failed" |
*
* @param {Monitor_State_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_failed: ((inputs?: Monitor_State_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_FailedInputs, {
    locale?: "en";
}, {}>;
