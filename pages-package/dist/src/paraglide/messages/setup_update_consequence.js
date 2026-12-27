/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Setup_Update_ConsequenceInputs */



/**
* | output |
* | --- |
* | "The project keeps its settings. Its harness files change, and need a commit. Chats at work there get the new checks right away." |
*
* @param {Setup_Update_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const setup_update_consequence = /** @type {((inputs?: Setup_Update_ConsequenceInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Update_ConsequenceInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("The project keeps its settings. Its harness files change, and need a commit. Chats at work there get the new checks right away.")
});