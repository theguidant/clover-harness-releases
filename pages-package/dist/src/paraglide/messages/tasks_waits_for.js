/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ tasks: NonNullable<unknown> }} Tasks_Waits_ForInputs */



/**
* | output |
* | --- |
* | "Waits for {tasks}" |
*
* @param {Tasks_Waits_ForInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const tasks_waits_for = /** @type {((inputs: Tasks_Waits_ForInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Tasks_Waits_ForInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Waits for ${i?.tasks}`)
});