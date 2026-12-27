/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Agent_Plain_Terminal_ReadingInputs */



/**
* | output |
* | --- |
* | "The agent runs in a plain terminal. To control it from here, start it in a program the harness can reach." |
*
* @param {Agent_Plain_Terminal_ReadingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const agent_plain_terminal_reading = /** @type {((inputs?: Agent_Plain_Terminal_ReadingInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Plain_Terminal_ReadingInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("The agent runs in a plain terminal. To control it from here, start it in a program the harness can reach.")
});