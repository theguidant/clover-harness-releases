/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Work_Column_TodoInputs */



/**
* | output |
* | --- |
* | "To do" |
*
* @param {Work_Column_TodoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const work_column_todo = /** @type {((inputs?: Work_Column_TodoInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Column_TodoInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("To do")
});