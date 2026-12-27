export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_CancelledInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_CancelledInputs */
/**
* | output |
* | --- |
* | "Cancelled" |
*
* @param {Monitor_State_CancelledInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_cancelled: ((inputs?: Monitor_State_CancelledInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_CancelledInputs, {
    locale?: "en";
}, {}>;
