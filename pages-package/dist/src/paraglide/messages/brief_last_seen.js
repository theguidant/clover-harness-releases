/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ ago: NonNullable<unknown> }} Brief_Last_SeenInputs */



/**
* | output |
* | --- |
* | "Last seen {ago}" |
*
* @param {Brief_Last_SeenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const brief_last_seen = /** @type {((inputs: Brief_Last_SeenInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Brief_Last_SeenInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Last seen ${i?.ago}`)
});