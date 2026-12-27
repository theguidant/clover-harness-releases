/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Monitor_Hide_DismissedInputs */



/**
* | output |
* | --- |
* | "Hide dismissed" |
*
* @param {Monitor_Hide_DismissedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const monitor_hide_dismissed = /** @type {((inputs?: Monitor_Hide_DismissedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Hide_DismissedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Hide dismissed")
});