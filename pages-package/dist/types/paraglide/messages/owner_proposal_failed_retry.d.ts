export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Proposal_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Proposal_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't save your answer. Try again." |
*
* @param {Owner_Proposal_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_proposal_failed_retry: ((inputs?: Owner_Proposal_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
