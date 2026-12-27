/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Now_Hide_StepsInputs */



/**
* | output |
* | --- |
* | "Hide steps" |
*
* @param {Now_Hide_StepsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const now_hide_steps = /** @type {((inputs?: Now_Hide_StepsInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Hide_StepsInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Hide steps")
});