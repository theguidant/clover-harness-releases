export type LocalizedString = import('../runtime.js').LocalizedString;
export type Side_Open_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Side_Open_HelpInputs */
/**
* | output |
* | --- |
* | "Opens a copy of this chat to ask and plan in while its agent works on." |
*
* @param {Side_Open_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const side_open_help: ((inputs?: Side_Open_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Side_Open_HelpInputs, {
    locale?: "en";
}, {}>;
