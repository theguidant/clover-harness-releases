/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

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
export const brief_proposals_failed = /** @type {((inputs: Brief_Proposals_FailedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Proposals_FailedInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Couldn't read the proposed rules. ${i?.reason}`)
});