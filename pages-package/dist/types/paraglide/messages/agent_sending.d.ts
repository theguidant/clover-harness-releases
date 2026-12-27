export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_SendingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_SendingInputs */
/**
* | output |
* | --- |
* | "Sending…" |
*
* @param {Agent_SendingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_sending: ((inputs?: Agent_SendingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_SendingInputs, {
    locale?: "en";
}, {}>;
