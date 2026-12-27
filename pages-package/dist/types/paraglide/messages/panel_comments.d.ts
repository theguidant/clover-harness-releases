export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_CommentsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_CommentsInputs */
/**
* | output |
* | --- |
* | "Comments" |
*
* @param {Panel_CommentsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_comments: ((inputs?: Panel_CommentsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_CommentsInputs, {
    locale?: "en";
}, {}>;
