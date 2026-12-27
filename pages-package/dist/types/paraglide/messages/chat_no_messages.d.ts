export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_No_MessagesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_No_MessagesInputs */
/**
* | output |
* | --- |
* | "No messages yet." |
*
* @param {Chat_No_MessagesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_no_messages: ((inputs?: Chat_No_MessagesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_No_MessagesInputs, {
    locale?: "en";
}, {}>;
