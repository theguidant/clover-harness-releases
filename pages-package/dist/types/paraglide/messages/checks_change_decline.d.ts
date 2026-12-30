export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_DeclineInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_DeclineInputs */
/**
* | output |
* | --- |
* | "Decline" |
*
* @param {Checks_Change_DeclineInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_decline: ((inputs?: Checks_Change_DeclineInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_DeclineInputs, {
    locale?: "en";
}, {}>;
