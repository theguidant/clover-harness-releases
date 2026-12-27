/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Owner_Stop_ConsequenceInputs */



/**
* | output |
* | --- |
* | "The agent's session ends. Its task stays in progress." |
*
* @param {Owner_Stop_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const owner_stop_consequence = /** @type {((inputs?: Owner_Stop_ConsequenceInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Stop_ConsequenceInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("The agent's session ends. Its task stays in progress.")
});