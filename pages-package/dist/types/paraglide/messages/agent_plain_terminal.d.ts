export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Plain_TerminalInputs = {
    hosts: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ hosts: NonNullable<unknown> }} Agent_Plain_TerminalInputs */
/**
* | output |
* | --- |
* | "The agent runs in a plain terminal. To control it from here, start it in {hosts}." |
*
* @param {Agent_Plain_TerminalInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_plain_terminal: ((inputs: Agent_Plain_TerminalInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Plain_TerminalInputs, {
    locale?: "en";
}, {}>;
