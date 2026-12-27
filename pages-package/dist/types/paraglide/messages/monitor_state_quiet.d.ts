export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_State_QuietInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_State_QuietInputs */
/**
* | output |
* | --- |
* | "No recent update" |
*
* @param {Monitor_State_QuietInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_state_quiet: ((inputs?: Monitor_State_QuietInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_State_QuietInputs, {
    locale?: "en";
}, {}>;
