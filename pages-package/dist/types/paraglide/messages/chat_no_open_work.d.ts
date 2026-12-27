export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_No_Open_WorkInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Chat_No_Open_WorkInputs */
/**
* | output |
* | --- |
* | "No work in progress." |
*
* @param {Chat_No_Open_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_no_open_work: ((inputs?: Chat_No_Open_WorkInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_No_Open_WorkInputs, {
    locale?: "en";
}, {}>;
