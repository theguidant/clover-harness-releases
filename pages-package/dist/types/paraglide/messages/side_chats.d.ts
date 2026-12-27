export type LocalizedString = import('../runtime.js').LocalizedString;
export type Side_ChatsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Side_ChatsInputs */
/**
* | output |
* | --- |
* | "Side chats" |
*
* @param {Side_ChatsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const side_chats: ((inputs?: Side_ChatsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_ChatsInputs, {
    locale?: "en";
}, {}>;
