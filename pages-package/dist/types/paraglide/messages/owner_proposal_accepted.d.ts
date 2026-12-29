export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_AcceptedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_AcceptedInputs */
/**
* | output |
* | --- |
* | "Rule added to this project." |
*
* @param {Owner_Proposal_AcceptedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_accepted: ((inputs?: Owner_Proposal_AcceptedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_AcceptedInputs, {
    locale?: "en";
}, {}>;
