export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_UntitledInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_UntitledInputs */
/**
* | output |
* | --- |
* | "Untitled chat" |
*
* @param {Chat_UntitledInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_untitled: ((inputs?: Chat_UntitledInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_UntitledInputs, {
    locale?: "en";
}, {}>;
