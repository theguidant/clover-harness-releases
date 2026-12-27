/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ size: NonNullable<unknown> }} Logs_Clear_ConsequenceInputs */



/**
* | output |
* | --- |
* | "This deletes {size} of logs and can't be undone. Agents can no longer look up what happened before now." |
*
* @param {Logs_Clear_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const logs_clear_consequence = /** @type {((inputs: Logs_Clear_ConsequenceInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_Clear_ConsequenceInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`This deletes ${i?.size} of logs and can't be undone. Agents can no longer look up what happened before now.`)
});