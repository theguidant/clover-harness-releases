export type LocalizedString = import('../runtime.js').LocalizedString;
export type Refusal_DismissedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Refusal_DismissedInputs */
/**
* | output |
* | --- |
* | "Report dismissed." |
*
* @param {Refusal_DismissedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const refusal_dismissed: ((inputs?: Refusal_DismissedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_DismissedInputs, {
    locale?: "en";
}, {}>;
