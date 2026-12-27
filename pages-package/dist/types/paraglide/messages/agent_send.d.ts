export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_SendInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_SendInputs */
/**
* | output |
* | --- |
* | "Send message" |
*
* @param {Agent_SendInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_send: ((inputs?: Agent_SendInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_SendInputs, {
    locale?: "en";
}, {}>;
