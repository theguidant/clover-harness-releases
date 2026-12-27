export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_MessagesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_MessagesInputs */
/**
* | output |
* | --- |
* | "Messages" |
*
* @param {Common_MessagesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_messages: ((inputs?: Common_MessagesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_MessagesInputs, {
    locale?: "en";
}, {}>;
