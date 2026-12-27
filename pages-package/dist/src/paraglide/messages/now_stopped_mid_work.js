/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Now_Stopped_Mid_WorkInputs */



/**
* | output |
* | --- |
* | "The agent stopped before the work was done." |
*
* @param {Now_Stopped_Mid_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const now_stopped_mid_work = /** @type {((inputs?: Now_Stopped_Mid_WorkInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Stopped_Mid_WorkInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("The agent stopped before the work was done.")
});