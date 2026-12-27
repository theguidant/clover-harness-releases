export type LocalizedString = import('../runtime.js').LocalizedString;
export type Refusal_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Refusal_MessageInputs */
/**
* | output |
* | --- |
* | "Check message" |
*
* @param {Refusal_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const refusal_message: ((inputs?: Refusal_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Refusal_MessageInputs, {
    locale?: "en";
}, {}>;
