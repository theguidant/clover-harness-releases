export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_StalledInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_StalledInputs */
/**
* | output |
* | --- |
* | "Stalled" |
*
* @param {Monitor_State_StalledInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_stalled: ((inputs?: Monitor_State_StalledInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_StalledInputs, {
    locale?: "en";
}, {}>;
