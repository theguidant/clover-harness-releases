/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ feature: NonNullable<unknown> }} Settings_Feature_PartsInputs */



/**
* | output |
* | --- |
* | "Show parts of {feature}" |
*
* @param {Settings_Feature_PartsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const settings_feature_parts = /** @type {((inputs: Settings_Feature_PartsInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Feature_PartsInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Show parts of ${i?.feature}`)
});