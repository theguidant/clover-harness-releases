export type LocalizedString = import('../runtime.js').LocalizedString;
export type Side_OpenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Side_OpenInputs */
/**
* | output |
* | --- |
* | "Side chat" |
*
* @param {Side_OpenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const side_open: ((inputs?: Side_OpenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_OpenInputs, {
    locale?: "en";
}, {}>;
