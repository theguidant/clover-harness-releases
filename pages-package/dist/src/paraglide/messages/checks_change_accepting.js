/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Checks_Change_AcceptingInputs */



/**
* | output |
* | --- |
* | "Accepting…" |
*
* @param {Checks_Change_AcceptingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_change_accepting = /** @type {((inputs?: Checks_Change_AcceptingInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AcceptingInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Accepting…")
});