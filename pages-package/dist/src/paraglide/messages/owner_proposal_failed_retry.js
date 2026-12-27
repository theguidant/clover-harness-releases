/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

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
export const owner_proposal_failed_retry = /** @type {((inputs?: Owner_Proposal_Failed_RetryInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_Failed_RetryInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Couldn't save your answer. Try again.")
});