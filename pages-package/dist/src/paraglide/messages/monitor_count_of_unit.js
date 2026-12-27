/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ done: NonNullable<unknown>, total: NonNullable<unknown>, unit: NonNullable<unknown> }} Monitor_Count_Of_UnitInputs */



/**
* | output |
* | --- |
* | "{done} of {total} {unit}" |
*
* @param {Monitor_Count_Of_UnitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_count_of_unit = /** @type {((inputs: Monitor_Count_Of_UnitInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Count_Of_UnitInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.done} of ${i?.total} ${i?.unit}`)
});