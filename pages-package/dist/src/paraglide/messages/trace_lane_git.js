/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Trace_Lane_GitInputs */



/**
* | output |
* | --- |
* | "Git" |
*
* @param {Trace_Lane_GitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const trace_lane_git = /** @type {((inputs?: Trace_Lane_GitInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Lane_GitInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Git")
});