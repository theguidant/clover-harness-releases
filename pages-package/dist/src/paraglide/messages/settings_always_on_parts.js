/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ parts: NonNullable<unknown> }} Settings_Always_On_PartsInputs */



/**
* | output |
* | --- |
* | "Always on: {parts}" |
*
* @param {Settings_Always_On_PartsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const settings_always_on_parts = /** @type {((inputs: Settings_Always_On_PartsInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Always_On_PartsInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Always on: ${i?.parts}`)
});