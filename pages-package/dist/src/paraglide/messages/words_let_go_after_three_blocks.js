/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Words_Let_Go_After_Three_BlocksInputs */



/**
* | output |
* | --- |
* | "The agent was let through after 3 blocks in a row." |
*
* @param {Words_Let_Go_After_Three_BlocksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const words_let_go_after_three_blocks = /** @type {((inputs?: Words_Let_Go_After_Three_BlocksInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Let_Go_After_Three_BlocksInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("The agent was let through after 3 blocks in a row.")
});