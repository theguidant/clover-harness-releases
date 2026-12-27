/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ moment: NonNullable<unknown>, ms: NonNullable<unknown> }} Panel_Moment_DurationInputs */



/**
* | output |
* | --- |
* | "{moment}, {ms} ms" |
*
* @param {Panel_Moment_DurationInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_moment_duration = /** @type {((inputs: Panel_Moment_DurationInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Moment_DurationInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.moment}, ${i?.ms} ms`)
});