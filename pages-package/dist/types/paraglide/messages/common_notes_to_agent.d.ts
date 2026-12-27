export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_Notes_To_AgentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_Notes_To_AgentInputs */
/**
* | output |
* | --- |
* | "Notes to agent" |
*
* @param {Common_Notes_To_AgentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_notes_to_agent: ((inputs?: Common_Notes_To_AgentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Notes_To_AgentInputs, {
    locale?: "en";
}, {}>;
