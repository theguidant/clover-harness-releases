export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_OpenInputs = {
    host: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ host: NonNullable<unknown> }} Agent_OpenInputs */
/**
* | output |
* | --- |
* | "Open in {host}" |
*
* @param {Agent_OpenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_open: ((inputs: Agent_OpenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_OpenInputs, {
    locale?: "en";
}, {}>;
