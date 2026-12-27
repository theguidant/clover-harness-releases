export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Up_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Up_OneInputs */
/**
* | output |
* | --- |
* | "1 command in the background" |
*
* @param {Now_Up_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_up_one: ((inputs?: Now_Up_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Up_OneInputs, {
    locale?: "en";
}, {}>;
