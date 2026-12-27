/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Derive_Check_SilentInputs */



/**
* | output |
* | --- |
* | "No findings yet" |
*
* @param {Derive_Check_SilentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_check_silent = /** @type {((inputs?: Derive_Check_SilentInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_SilentInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("No findings yet")
});