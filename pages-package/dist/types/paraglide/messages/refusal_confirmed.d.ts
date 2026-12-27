export type LocalizedString = import('../runtime.js').LocalizedString;
export type Refusal_ConfirmedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Refusal_ConfirmedInputs */
/**
* | output |
* | --- |
* | "False alarm confirmed." |
*
* @param {Refusal_ConfirmedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const refusal_confirmed: ((inputs?: Refusal_ConfirmedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_ConfirmedInputs, {
    locale?: "en";
}, {}>;
