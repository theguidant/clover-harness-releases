/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Side_ChatsInputs */



/**
* | output |
* | --- |
* | "Side chats" |
*
* @param {Side_ChatsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const side_chats = /** @type {((inputs?: Side_ChatsInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_ChatsInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Side chats")
});