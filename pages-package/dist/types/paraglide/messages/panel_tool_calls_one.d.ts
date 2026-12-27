export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Tool_Calls_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Tool_Calls_OneInputs */
/**
* | output |
* | --- |
* | "1 tool call" |
*
* @param {Panel_Tool_Calls_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_tool_calls_one: ((inputs?: Panel_Tool_Calls_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Tool_Calls_OneInputs, {
    locale?: "en";
}, {}>;
