export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_DeclineInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_DeclineInputs */
/**
* | output |
* | --- |
* | "Decline" |
*
* @param {Owner_Proposal_DeclineInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_decline: ((inputs?: Owner_Proposal_DeclineInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_DeclineInputs, {
    locale?: "en";
}, {}>;
