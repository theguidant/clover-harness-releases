export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Checks_ChangeInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Checks_ChangeInputs */
/**
* | output |
* | --- |
* | "Checks change" |
*
* @param {Now_Checks_ChangeInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_checks_change: ((inputs?: Now_Checks_ChangeInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Checks_ChangeInputs, {
    locale?: "en";
}, {}>;
