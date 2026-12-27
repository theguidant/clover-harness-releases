export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_PauseInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_PauseInputs */
/**
* | output |
* | --- |
* | "Pause" |
*
* @param {Agent_PauseInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_pause: ((inputs?: Agent_PauseInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_PauseInputs, {
    locale?: "en";
}, {}>;
