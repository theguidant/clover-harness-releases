export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_AddInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_AddInputs */
/**
* | output |
* | --- |
* | "Add to this project" |
*
* @param {Owner_Proposal_AddInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_add: ((inputs?: Owner_Proposal_AddInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_AddInputs, {
    locale?: "en";
}, {}>;
