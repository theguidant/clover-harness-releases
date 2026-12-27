/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Tasks_Waits_For_YouInputs */



/**
* | output |
* | --- |
* | "Waits for you" |
*
* @param {Tasks_Waits_For_YouInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const tasks_waits_for_you = /** @type {((inputs?: Tasks_Waits_For_YouInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_Waits_For_YouInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Waits for you")
});