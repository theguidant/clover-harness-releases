/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Agent_StopInputs */



/**
* | output |
* | --- |
* | "Stop" |
*
* @param {Agent_StopInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const agent_stop = /** @type {((inputs?: Agent_StopInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_StopInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Stop")
});