export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_AcceptInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_AcceptInputs */
/**
* | output |
* | --- |
* | "Accept" |
*
* @param {Checks_Change_AcceptInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_accept: ((inputs?: Checks_Change_AcceptInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_AcceptInputs, {
    locale?: "en";
}, {}>;
