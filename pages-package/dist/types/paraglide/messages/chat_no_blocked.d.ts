export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_No_BlockedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_No_BlockedInputs */
/**
* | output |
* | --- |
* | "No blocked actions." |
*
* @param {Chat_No_BlockedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_no_blocked: ((inputs?: Chat_No_BlockedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_No_BlockedInputs, {
    locale?: "en";
}, {}>;
