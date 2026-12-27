/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ title: NonNullable<unknown>, state: NonNullable<unknown> }} Monitor_Change_Status_OfInputs */



/**
* | output |
* | --- |
* | "Change status of {title}: {state}" |
*
* @param {Monitor_Change_Status_OfInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_change_status_of = /** @type {((inputs: Monitor_Change_Status_OfInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Change_Status_OfInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Change status of ${i?.title}: ${i?.state}`)
});