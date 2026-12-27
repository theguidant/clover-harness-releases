/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ state: NonNullable<unknown>, step: NonNullable<unknown>, title: NonNullable<unknown> }} Monitor_Event_StepInputs */



/**
* | output |
* | --- |
* | "{state}: step {step}, {title}" |
*
* @param {Monitor_Event_StepInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_event_step = /** @type {((inputs: Monitor_Event_StepInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Event_StepInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.state}: step ${i?.step}, ${i?.title}`)
});