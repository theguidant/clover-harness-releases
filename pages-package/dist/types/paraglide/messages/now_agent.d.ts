export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_AgentInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Now_AgentInputs */
/**
* | output |
* | --- |
* | "Agent in {name}" |
*
* @param {Now_AgentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_agent: ((inputs: Now_AgentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_AgentInputs, {
    locale?: "en";
}, {}>;
