export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Reply_Show_AllInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Reply_Show_AllInputs */
/**
* | output |
* | --- |
* | "Show all" |
*
* @param {Panel_Reply_Show_AllInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_reply_show_all: ((inputs?: Panel_Reply_Show_AllInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Reply_Show_AllInputs, {
    locale?: "en";
}, {}>;
