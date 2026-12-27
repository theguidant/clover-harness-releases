/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Agent_Not_NotedInputs */



/**
* | output |
* | --- |
* | "Actions aren't available. The harness has no record of where this session ran." |
*
* @param {Agent_Not_NotedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const agent_not_noted = /** @type {((inputs?: Agent_Not_NotedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Not_NotedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Actions aren't available. The harness has no record of where this session ran.")
});