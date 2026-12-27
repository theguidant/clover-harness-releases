export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Mode_HelpInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Mode_HelpInputs */
/**
* | output |
* | --- |
* | "Most checks only warn until these are fixed." |
*
* @param {Setup_Mode_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_mode_help: ((inputs?: Setup_Mode_HelpInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Mode_HelpInputs, {
    locale?: "en";
}, {}>;
