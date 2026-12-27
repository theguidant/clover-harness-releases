export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_Earlier_WorkInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_Earlier_WorkInputs */
/**
* | output |
* | --- |
* | "Earlier work" |
*
* @param {Chat_Earlier_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_earlier_work: ((inputs?: Chat_Earlier_WorkInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_Earlier_WorkInputs, {
    locale?: "en";
}, {}>;
