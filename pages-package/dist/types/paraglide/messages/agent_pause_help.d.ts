export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Pause_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Pause_HelpInputs */
/**
* | output |
* | --- |
* | "Interrupts the agent's current step. It waits for your next message." |
*
* @param {Agent_Pause_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_pause_help: ((inputs?: Agent_Pause_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Pause_HelpInputs, {
    locale?: "en";
}, {}>;
