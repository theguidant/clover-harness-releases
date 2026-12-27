/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Checks_False_Alarm_DescriptionInputs */



/**
* | output |
* | --- |
* | "It's added to Corrections and counted against this check." |
*
* @param {Checks_False_Alarm_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_false_alarm_description = /** @type {((inputs?: Checks_False_Alarm_DescriptionInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_DescriptionInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("It's added to Corrections and counted against this check.")
});