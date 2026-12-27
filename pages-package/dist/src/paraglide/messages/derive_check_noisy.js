/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Derive_Check_NoisyInputs */



/**
* | output |
* | --- |
* | "Too many false alarms" |
*
* @param {Derive_Check_NoisyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_check_noisy = /** @type {((inputs?: Derive_Check_NoisyInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_NoisyInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Too many false alarms")
});