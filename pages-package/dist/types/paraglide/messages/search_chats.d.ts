export type LocalizedString = import('../runtime.js').LocalizedString;
export type Search_ChatsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Search_ChatsInputs */
/**
* | output |
* | --- |
* | "Chats" |
*
* @param {Search_ChatsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const search_chats: ((inputs?: Search_ChatsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_ChatsInputs, {
    locale?: "en";
}, {}>;
