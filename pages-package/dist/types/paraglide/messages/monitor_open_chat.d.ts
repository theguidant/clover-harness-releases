export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Open_ChatInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Open_ChatInputs */
/**
* | output |
* | --- |
* | "Open chat" |
*
* @param {Monitor_Open_ChatInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_open_chat: ((inputs?: Monitor_Open_ChatInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Open_ChatInputs, {
    locale?: "en";
}, {}>;
