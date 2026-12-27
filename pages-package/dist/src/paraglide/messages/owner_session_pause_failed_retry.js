/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Owner_Session_Pause_Failed_RetryInputs */



/**
* | output |
* | --- |
* | "Couldn't pause the agent. Try again." |
*
* @param {Owner_Session_Pause_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const owner_session_pause_failed_retry = /** @type {((inputs?: Owner_Session_Pause_Failed_RetryInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_Pause_Failed_RetryInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Couldn't pause the agent. Try again.")
});