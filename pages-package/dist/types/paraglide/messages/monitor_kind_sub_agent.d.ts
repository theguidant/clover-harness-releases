export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Kind_Sub_AgentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Kind_Sub_AgentInputs */
/**
* | output |
* | --- |
* | "Sub-agent" |
*
* @param {Monitor_Kind_Sub_AgentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_kind_sub_agent: ((inputs?: Monitor_Kind_Sub_AgentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_Sub_AgentInputs, {
    locale?: "en";
}, {}>;
