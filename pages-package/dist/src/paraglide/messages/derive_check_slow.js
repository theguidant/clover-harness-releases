/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Derive_Check_SlowInputs */



/**
* | output |
* | --- |
* | "Over time limit" |
*
* @param {Derive_Check_SlowInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_check_slow = /** @type {((inputs?: Derive_Check_SlowInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_SlowInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Over time limit")
});