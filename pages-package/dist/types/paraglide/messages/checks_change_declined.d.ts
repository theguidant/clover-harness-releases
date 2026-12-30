export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_DeclinedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_DeclinedInputs */
/**
* | output |
* | --- |
* | "Change declined." |
*
* @param {Checks_Change_DeclinedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_declined: ((inputs?: Checks_Change_DeclinedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_DeclinedInputs, {
    locale?: "en";
}, {}>;
