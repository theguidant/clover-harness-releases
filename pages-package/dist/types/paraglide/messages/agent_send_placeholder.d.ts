export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Send_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Send_PlaceholderInputs */
/**
* | output |
* | --- |
* | "Run the tests again before you commit." |
*
* @param {Agent_Send_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_send_placeholder: ((inputs?: Agent_Send_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Send_PlaceholderInputs, {
    locale?: "en";
}, {}>;
