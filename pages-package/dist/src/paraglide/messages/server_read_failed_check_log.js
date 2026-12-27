/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ said: NonNullable<unknown> }} Server_Read_Failed_Check_LogInputs */



/**
* | output |
* | --- |
* | "Couldn't read the check log. The harness returned: {said}" |
*
* @param {Server_Read_Failed_Check_LogInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const server_read_failed_check_log = /** @type {((inputs: Server_Read_Failed_Check_LogInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Read_Failed_Check_LogInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Couldn't read the check log. The harness returned: ${i?.said}`)
});