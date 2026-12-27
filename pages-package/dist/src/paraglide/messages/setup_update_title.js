/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ project: NonNullable<unknown>, version: NonNullable<unknown> }} Setup_Update_TitleInputs */



/**
* | output |
* | --- |
* | "Update {project} to {version}?" |
*
* @param {Setup_Update_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const setup_update_title = /** @type {((inputs: Setup_Update_TitleInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_TitleInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`Update ${i?.project} to ${i?.version}?`)
});