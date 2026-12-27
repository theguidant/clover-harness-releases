/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Question_RecommendationInputs */



/**
* | output |
* | --- |
* | "Recommendation, accepted with Yes" |
*
* @param {Question_RecommendationInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const question_recommendation = /** @type {((inputs?: Question_RecommendationInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Question_RecommendationInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Recommendation, accepted with Yes")
});