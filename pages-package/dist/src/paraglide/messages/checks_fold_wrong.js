/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown>, wrong: NonNullable<unknown> }} Checks_Fold_WrongInputs */



/**
* | output |
* | --- |
* | "{count} checks, {wrong} with a problem" |
*
* @param {Checks_Fold_WrongInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const checks_fold_wrong = /** @type {((inputs: Checks_Fold_WrongInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Fold_WrongInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.count} checks, ${i?.wrong} with a problem`)
});