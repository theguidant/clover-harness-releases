/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ hours: NonNullable<unknown> }} Derive_HoursInputs */



/**
* | output |
* | --- |
* | "{hours}h" |
*
* @param {Derive_HoursInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_hours = /** @type {((inputs: Derive_HoursInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_HoursInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.hours}h`)
});