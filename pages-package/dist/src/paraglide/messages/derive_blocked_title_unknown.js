/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Derive_Blocked_Title_UnknownInputs */



/**
* | output |
* | --- |
* | "{name} blocked by a check" |
*
* @param {Derive_Blocked_Title_UnknownInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const derive_blocked_title_unknown = /** @type {((inputs: Derive_Blocked_Title_UnknownInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Blocked_Title_UnknownInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.name} blocked by a check`)
});