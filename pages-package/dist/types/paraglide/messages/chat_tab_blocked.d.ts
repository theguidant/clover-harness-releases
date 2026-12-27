export type LocalizedString = import('../runtime.js').LocalizedString;
export type Chat_Tab_BlockedInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Chat_Tab_BlockedInputs */
/**
* | output |
* | --- |
* | "Blocked actions ({count})" |
*
* @param {Chat_Tab_BlockedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const chat_tab_blocked: ((inputs: Chat_Tab_BlockedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Chat_Tab_BlockedInputs, {
    locale?: "en";
}, {}>;
