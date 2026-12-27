/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown>, check: NonNullable<unknown> }} Derive_Blocked_TitleInputs */



/**
* | output |
* | --- |
* | "{name} blocked by {check}" |
*
* @param {Derive_Blocked_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_blocked_title = /** @type {((inputs: Derive_Blocked_TitleInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Blocked_TitleInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.name} blocked by ${i?.check}`)
});