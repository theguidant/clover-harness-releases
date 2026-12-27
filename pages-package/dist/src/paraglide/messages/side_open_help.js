/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Side_Open_HelpInputs */



/**
* | output |
* | --- |
* | "Opens a copy of this chat to ask and plan in while its agent works on." |
*
* @param {Side_Open_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const side_open_help = /** @type {((inputs?: Side_Open_HelpInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_Open_HelpInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Opens a copy of this chat to ask and plan in while its agent works on.")
});