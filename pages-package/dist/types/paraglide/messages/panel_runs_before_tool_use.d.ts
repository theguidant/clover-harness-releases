export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Runs_Before_Tool_UseInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Runs_Before_Tool_UseInputs */
/**
* | output |
* | --- |
* | "Runs before tool use are only logged when the check blocks something." |
*
* @param {Panel_Runs_Before_Tool_UseInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_runs_before_tool_use: ((inputs?: Panel_Runs_Before_Tool_UseInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Runs_Before_Tool_UseInputs, {
    locale?: "en";
}, {}>;
