/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ place: NonNullable<unknown>, total: NonNullable<unknown>, title: NonNullable<unknown> }} Now_StepInputs */



/**
* | output |
* | --- |
* | "Step {place} of {total}: {title}" |
*
* @param {Now_StepInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const now_step = /** @type {((inputs: Now_StepInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_StepInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Step ${i?.place} of ${i?.total}: ${i?.title}`)
});