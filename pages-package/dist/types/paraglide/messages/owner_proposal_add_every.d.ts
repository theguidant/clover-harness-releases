export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_Add_EveryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_Add_EveryInputs */
/**
* | output |
* | --- |
* | "Add to every project" |
*
* @param {Owner_Proposal_Add_EveryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_add_every: ((inputs?: Owner_Proposal_Add_EveryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_Add_EveryInputs, {
    locale?: "en";
}, {}>;
