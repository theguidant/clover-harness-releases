/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ message: NonNullable<unknown> }} Projects_Read_FailedInputs */



/**
* | output |
* | --- |
* | "Couldn't read the projects. {message} Trying again…" |
*
* @param {Projects_Read_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const projects_read_failed = /** @type {((inputs: Projects_Read_FailedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Read_FailedInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Couldn't read the projects. ${i?.message} Trying again…`)
});