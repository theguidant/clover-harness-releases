export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Kind_AgentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Kind_AgentInputs */
/**
* | output |
* | --- |
* | "Agent" |
*
* @param {Monitor_Kind_AgentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_kind_agent: ((inputs?: Monitor_Kind_AgentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_AgentInputs, {
    locale?: "en";
}, {}>;
