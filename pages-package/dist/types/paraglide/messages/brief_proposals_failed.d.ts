export type LocalizedString = import('../runtime.js').LocalizedString;
export type Brief_Proposals_FailedInputs = {
    reason: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ reason: NonNullable<unknown> }} Brief_Proposals_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't read the proposed rules. {reason}" |
*
* @param {Brief_Proposals_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const brief_proposals_failed: ((inputs: Brief_Proposals_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Proposals_FailedInputs, {
    locale?: "en";
}, {}>;
