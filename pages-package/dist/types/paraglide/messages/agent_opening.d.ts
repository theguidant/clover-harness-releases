export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_OpeningInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Agent_OpeningInputs */
/**
* | output |
* | --- |
* | "Opening…" |
*
* @param {Agent_OpeningInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_opening: ((inputs?: Agent_OpeningInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_OpeningInputs, {
    locale?: "en";
}, {}>;
