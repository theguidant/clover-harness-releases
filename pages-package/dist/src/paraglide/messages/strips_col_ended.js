/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Strips_Col_EndedInputs */



/**
* | output |
* | --- |
* | "Ended" |
*
* @param {Strips_Col_EndedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const strips_col_ended = /** @type {((inputs?: Strips_Col_EndedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Strips_Col_EndedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Ended")
});