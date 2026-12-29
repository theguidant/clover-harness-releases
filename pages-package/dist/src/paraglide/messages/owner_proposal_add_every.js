/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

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
export const owner_proposal_add_every = /** @type {((inputs?: Owner_Proposal_Add_EveryInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Proposal_Add_EveryInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Add to every project")
});