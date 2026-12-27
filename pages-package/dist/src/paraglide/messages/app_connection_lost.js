/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} App_Connection_LostInputs */



/**
* | output |
* | --- |
* | "Connection to Clover Harness lost. Reconnecting…" |
*
* @param {App_Connection_LostInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const app_connection_lost = /** @type {((inputs?: App_Connection_LostInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Connection_LostInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Connection to Clover Harness lost. Reconnecting…")
});