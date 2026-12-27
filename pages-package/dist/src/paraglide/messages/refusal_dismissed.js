/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Refusal_DismissedInputs */



/**
* | output |
* | --- |
* | "Report dismissed." |
*
* @param {Refusal_DismissedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const refusal_dismissed = /** @type {((inputs?: Refusal_DismissedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_DismissedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Report dismissed.")
});