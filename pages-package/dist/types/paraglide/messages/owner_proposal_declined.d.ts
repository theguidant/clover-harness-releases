export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_DeclinedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_DeclinedInputs */
/**
* | output |
* | --- |
* | "Rule declined." |
*
* @param {Owner_Proposal_DeclinedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_declined: ((inputs?: Owner_Proposal_DeclinedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_DeclinedInputs, {
    locale?: "en";
}, {}>;
