export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Not_NotedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Not_NotedInputs */
/**
* | output |
* | --- |
* | "Actions aren't available. The harness has no record of where this session ran." |
*
* @param {Agent_Not_NotedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_not_noted: ((inputs?: Agent_Not_NotedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Not_NotedInputs, {
    locale?: "en";
}, {}>;
