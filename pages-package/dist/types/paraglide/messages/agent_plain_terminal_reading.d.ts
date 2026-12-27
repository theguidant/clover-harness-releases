export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Plain_Terminal_ReadingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_Plain_Terminal_ReadingInputs */
/**
* | output |
* | --- |
* | "The agent runs in a plain terminal. To control it from here, start it in a program the harness can reach." |
*
* @param {Agent_Plain_Terminal_ReadingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_plain_terminal_reading: ((inputs?: Agent_Plain_Terminal_ReadingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Plain_Terminal_ReadingInputs, {
    locale?: "en";
}, {}>;
