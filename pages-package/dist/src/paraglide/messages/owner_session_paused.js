/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Owner_Session_PausedInputs */



/**
* | output |
* | --- |
* | "Agent paused." |
*
* @param {Owner_Session_PausedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const owner_session_paused = /** @type {((inputs?: Owner_Session_PausedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_PausedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Agent paused.")
});