/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Now_ReportInputs */



/**
* | output |
* | --- |
* | "Possible false alarm" |
*
* @param {Now_ReportInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const now_report = /** @type {((inputs?: Now_ReportInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_ReportInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Possible false alarm")
});