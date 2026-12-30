/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ field: NonNullable<unknown>, was: NonNullable<unknown>, now: NonNullable<unknown> }} Checks_Change_FieldInputs */



/**
* | output |
* | --- |
* | "{field}: {was} → {now}" |
*
* @param {Checks_Change_FieldInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_change_field = /** @type {((inputs: Checks_Change_FieldInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_FieldInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.field}: ${i?.was} → ${i?.now}`)
});