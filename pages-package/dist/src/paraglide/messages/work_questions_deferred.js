/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Work_Questions_DeferredInputs */



/**
* | output |
* | --- |
* | "Deferred" |
*
* @param {Work_Questions_DeferredInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const work_questions_deferred = /** @type {((inputs?: Work_Questions_DeferredInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Questions_DeferredInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Deferred")
});