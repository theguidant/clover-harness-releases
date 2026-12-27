export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_OpenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_OpenInputs */
/**
* | output |
* | --- |
* | "Open" |
*
* @param {Common_OpenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_open: ((inputs?: Common_OpenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_OpenInputs, {
    locale?: "en";
}, {}>;
