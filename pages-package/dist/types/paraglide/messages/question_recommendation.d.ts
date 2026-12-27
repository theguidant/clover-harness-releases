export type LocalizedString = import('../runtime.js').LocalizedString;
export type Question_RecommendationInputs = {};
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
export declare const question_recommendation: ((inputs?: Question_RecommendationInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Question_RecommendationInputs, {
    locale?: "en";
}, {}>;
