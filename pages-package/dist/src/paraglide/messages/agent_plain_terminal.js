/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ hosts: NonNullable<unknown> }} Agent_Plain_TerminalInputs */



/**
* | output |
* | --- |
* | "The agent runs in a plain terminal. To control it from here, start it in {hosts}." |
*
* @param {Agent_Plain_TerminalInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const agent_plain_terminal = /** @type {((inputs: Agent_Plain_TerminalInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Plain_TerminalInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`The agent runs in a plain terminal. To control it from here, start it in ${i?.hosts}.`)
});