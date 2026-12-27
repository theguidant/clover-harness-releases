export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Tool_Calls_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Panel_Tool_Calls_ManyInputs */
/**
* | output |
* | --- |
* | "{count} tool calls" |
*
* @param {Panel_Tool_Calls_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_tool_calls_many: ((inputs: Panel_Tool_Calls_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Tool_Calls_ManyInputs, {
    locale?: "en";
}, {}>;
