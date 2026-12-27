export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Reply_Show_LessInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Reply_Show_LessInputs */
/**
* | output |
* | --- |
* | "Show less" |
*
* @param {Panel_Reply_Show_LessInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_reply_show_less: ((inputs?: Panel_Reply_Show_LessInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Reply_Show_LessInputs, {
    locale?: "en";
}, {}>;
