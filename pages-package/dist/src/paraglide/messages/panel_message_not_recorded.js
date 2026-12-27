/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Panel_Message_Not_RecordedInputs */



/**
* | output |
* | --- |
* | "Not recorded. Older runs don't keep it." |
*
* @param {Panel_Message_Not_RecordedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_message_not_recorded = /** @type {((inputs?: Panel_Message_Not_RecordedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Message_Not_RecordedInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Not recorded. Older runs don't keep it.")
});