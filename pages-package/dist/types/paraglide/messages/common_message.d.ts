export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_MessageInputs */
/**
* | output |
* | --- |
* | "Message" |
*
* @param {Common_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_message: ((inputs?: Common_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_MessageInputs, {
    locale?: "en";
}, {}>;
