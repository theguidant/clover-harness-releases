export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't save your answer." |
*
* @param {Owner_Proposal_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_failed: ((inputs?: Owner_Proposal_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_FailedInputs, {
    locale?: "en";
}, {}>;
