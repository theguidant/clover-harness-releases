export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_RunningInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_RunningInputs */
/**
* | output |
* | --- |
* | "Running" |
*
* @param {Monitor_State_RunningInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_running: ((inputs?: Monitor_State_RunningInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_RunningInputs, {
    locale?: "en";
}, {}>;
