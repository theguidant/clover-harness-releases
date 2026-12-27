export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_No_ChatInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_No_ChatInputs */
/**
* | output |
* | --- |
* | "Not started from a chat" |
*
* @param {Monitor_No_ChatInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_no_chat: ((inputs?: Monitor_No_ChatInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_No_ChatInputs, {
    locale?: "en";
}, {}>;
