/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Strips_Col_StartedInputs */



/**
* | output |
* | --- |
* | "Started" |
*
* @param {Strips_Col_StartedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const strips_col_started = /** @type {((inputs?: Strips_Col_StartedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Strips_Col_StartedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Started")
});