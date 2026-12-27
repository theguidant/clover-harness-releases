export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_StopInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_StopInputs */
/**
* | output |
* | --- |
* | "Stop" |
*
* @param {Agent_StopInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_stop: ((inputs?: Agent_StopInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_StopInputs, {
    locale?: "en";
}, {}>;
