/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Logs_ClearedInputs */



/**
* | output |
* | --- |
* | "Logs cleared." |
*
* @param {Logs_ClearedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const logs_cleared = /** @type {((inputs?: Logs_ClearedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_ClearedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Logs cleared.")
});