/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Checks_Change_AcceptedInputs */



/**
* | output |
* | --- |
* | "Change accepted." |
*
* @param {Checks_Change_AcceptedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_change_accepted = /** @type {((inputs?: Checks_Change_AcceptedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AcceptedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Change accepted.")
});