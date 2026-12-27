export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Send_DescriptionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Send_DescriptionInputs */
/**
* | output |
* | --- |
* | "The agent gets it as if you typed it in its terminal." |
*
* @param {Agent_Send_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_send_description: ((inputs?: Agent_Send_DescriptionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Send_DescriptionInputs, {
    locale?: "en";
}, {}>;
