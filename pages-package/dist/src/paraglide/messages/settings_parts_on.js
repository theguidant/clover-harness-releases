/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ on: NonNullable<unknown>, all: NonNullable<unknown> }} Settings_Parts_OnInputs */



/**
* | output |
* | --- |
* | "{on} of {all} on" |
*
* @param {Settings_Parts_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const settings_parts_on = /** @type {((inputs: Settings_Parts_OnInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Parts_OnInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.on} of ${i?.all} on`)
});