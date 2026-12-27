/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ date: NonNullable<unknown> }} Logs_OldestInputs */



/**
* | output |
* | --- |
* | "Oldest: {date}" |
*
* @param {Logs_OldestInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const logs_oldest = /** @type {((inputs: Logs_OldestInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_OldestInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Oldest: ${i?.date}`)
});