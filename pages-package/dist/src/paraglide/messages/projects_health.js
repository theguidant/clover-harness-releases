/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ health: NonNullable<unknown>, version: NonNullable<unknown> }} Projects_HealthInputs */



/**
* | output |
* | --- |
* | "{health}, harness {version}" |
*
* @param {Projects_HealthInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const projects_health = /** @type {((inputs: Projects_HealthInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_HealthInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.health}, harness ${i?.version}`)
});