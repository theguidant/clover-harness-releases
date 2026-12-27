export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Send_TitleInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Agent_Send_TitleInputs */
/**
* | output |
* | --- |
* | "Send a message to {name}" |
*
* @param {Agent_Send_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_send_title: ((inputs: Agent_Send_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Send_TitleInputs, {
    locale?: "en";
}, {}>;
