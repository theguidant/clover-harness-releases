export type LocalizedString = import('../runtime.js').LocalizedString;
export type Agent_Not_OfferedInputs = {
    host: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ host: NonNullable<unknown> }} Agent_Not_OfferedInputs */
/**
* | output |
* | --- |
* | "Greyed-out actions aren't available in {host}. Use {host} for those." |
*
* @param {Agent_Not_OfferedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const agent_not_offered: ((inputs: Agent_Not_OfferedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Not_OfferedInputs, {
    locale?: "en";
}, {}>;
