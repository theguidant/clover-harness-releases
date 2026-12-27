/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Chat_UntitledInputs */



/**
* | output |
* | --- |
* | "Untitled chat" |
*
* @param {Chat_UntitledInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const chat_untitled = /** @type {((inputs?: Chat_UntitledInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_UntitledInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Untitled chat")
});