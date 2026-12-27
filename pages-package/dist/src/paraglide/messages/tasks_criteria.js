/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ checked: NonNullable<unknown>, total: NonNullable<unknown> }} Tasks_CriteriaInputs */



/**
* | output |
* | --- |
* | "{checked} of {total} criteria met" |
*
* @param {Tasks_CriteriaInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const tasks_criteria = /** @type {((inputs: Tasks_CriteriaInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_CriteriaInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.checked} of ${i?.total} criteria met`)
});