export type LocalizedString = import('../runtime.js').LocalizedString;
export type Side_OfInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Side_OfInputs */
/**
* | output |
* | --- |
* | "Side chat of" |
*
* @param {Side_OfInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const side_of: ((inputs?: Side_OfInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_OfInputs, {
    locale?: "en";
}, {}>;
