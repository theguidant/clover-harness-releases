export type LocalizedString = import('../runtime.js').LocalizedString;
export type Refusal_DismissInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Refusal_DismissInputs */
/**
* | output |
* | --- |
* | "Dismiss report" |
*
* @param {Refusal_DismissInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const refusal_dismiss: ((inputs?: Refusal_DismissInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_DismissInputs, {
    locale?: "en";
}, {}>;
