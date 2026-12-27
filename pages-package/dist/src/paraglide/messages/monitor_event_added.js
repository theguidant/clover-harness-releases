/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ step: NonNullable<unknown>, title: NonNullable<unknown> }} Monitor_Event_AddedInputs */



/**
* | output |
* | --- |
* | "Added step {step}: {title}" |
*
* @param {Monitor_Event_AddedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_event_added = /** @type {((inputs: Monitor_Event_AddedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Event_AddedInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Added step ${i?.step}: ${i?.title}`)
});