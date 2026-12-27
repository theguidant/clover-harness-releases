/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ host: NonNullable<unknown> }} Agent_Not_OfferedInputs */



/**
* | output |
* | --- |
* | "Greyed-out actions aren't available in {host}. Use {host} for those." |
*
* @param {Agent_Not_OfferedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const agent_not_offered = /** @type {((inputs: Agent_Not_OfferedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Agent_Not_OfferedInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Greyed-out actions aren't available in ${i?.host}. Use ${i?.host} for those.`)
});