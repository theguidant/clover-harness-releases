export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_Accepted_EveryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_Accepted_EveryInputs */
/**
* | output |
* | --- |
* | "Rule added to your rules for every project." |
*
* @param {Owner_Proposal_Accepted_EveryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_accepted_every: ((inputs?: Owner_Proposal_Accepted_EveryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_Accepted_EveryInputs, {
    locale?: "en";
}, {}>;
