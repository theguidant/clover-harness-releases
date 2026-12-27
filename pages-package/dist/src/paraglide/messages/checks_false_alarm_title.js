/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ check: NonNullable<unknown> }} Checks_False_Alarm_TitleInputs */



/**
* | output |
* | --- |
* | "Report a false alarm for {check}?" |
*
* @param {Checks_False_Alarm_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_false_alarm_title = /** @type {((inputs: Checks_False_Alarm_TitleInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_TitleInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Report a false alarm for ${i?.check}?`)
});