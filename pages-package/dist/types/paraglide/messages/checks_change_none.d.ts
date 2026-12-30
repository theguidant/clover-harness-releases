export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_NoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_NoneInputs */
/**
* | output |
* | --- |
* | "none" |
*
* @param {Checks_Change_NoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_none: ((inputs?: Checks_Change_NoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_NoneInputs, {
    locale?: "en";
}, {}>;
