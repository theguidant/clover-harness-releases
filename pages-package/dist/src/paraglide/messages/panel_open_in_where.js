/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ host: NonNullable<unknown>, where: NonNullable<unknown> }} Panel_Open_In_WhereInputs */



/**
* | output |
* | --- |
* | "Open in {host}: {where}" |
*
* @param {Panel_Open_In_WhereInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_open_in_where = /** @type {((inputs: Panel_Open_In_WhereInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Open_In_WhereInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Open in ${i?.host}: ${i?.where}`)
});