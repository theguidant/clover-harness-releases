/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Panel_No_Message_TerminalInputs */



/**
* | output |
* | --- |
* | "None. A commit from the terminal started this check." |
*
* @param {Panel_No_Message_TerminalInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_no_message_terminal = /** @type {((inputs?: Panel_No_Message_TerminalInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_No_Message_TerminalInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("None. A commit from the terminal started this check.")
});