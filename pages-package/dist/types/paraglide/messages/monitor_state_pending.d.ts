export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_PendingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_PendingInputs */
/**
* | output |
* | --- |
* | "Not started" |
*
* @param {Monitor_State_PendingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_pending: ((inputs?: Monitor_State_PendingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_PendingInputs, {
    locale?: "en";
}, {}>;
