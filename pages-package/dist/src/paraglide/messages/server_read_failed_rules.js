/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_RulesInputs */



/**
* | output |
* | --- |
* | "Couldn't read the rules. The harness returned: {said}" |
*
* @param {Server_Read_Failed_RulesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const server_read_failed_rules = /** @type {((inputs: Server_Read_Failed_RulesInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_RulesInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Couldn't read the rules. The harness returned: ${i?.said}`)
});