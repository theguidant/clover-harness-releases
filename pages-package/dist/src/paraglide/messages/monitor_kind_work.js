/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Monitor_Kind_WorkInputs */



/**
* | output |
* | --- |
* | "Steps" |
*
* @param {Monitor_Kind_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_kind_work = /** @type {((inputs?: Monitor_Kind_WorkInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_WorkInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Steps")
});