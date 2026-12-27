export type LocalizedString = import('../runtime.js').LocalizedString;
export type Refusal_ConfirmInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Refusal_ConfirmInputs */
/**
* | output |
* | --- |
* | "Confirm false alarm" |
*
* @param {Refusal_ConfirmInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const refusal_confirm: ((inputs?: Refusal_ConfirmInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_ConfirmInputs, {
    locale?: "en";
}, {}>;
