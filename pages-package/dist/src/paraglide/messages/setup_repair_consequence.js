/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Setup_Repair_ConsequenceInputs */



/**
* | output |
* | --- |
* | "Manual changes to the files setup manages will be overwritten." |
*
* @param {Setup_Repair_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const setup_repair_consequence = /** @type {((inputs?: Setup_Repair_ConsequenceInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Repair_ConsequenceInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Manual changes to the files setup manages will be overwritten.")
});