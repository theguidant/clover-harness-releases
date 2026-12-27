export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Mode_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Mode_TitleInputs */
/**
* | output |
* | --- |
* | "Setup mode" |
*
* @param {Setup_Mode_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_mode_title: ((inputs?: Setup_Mode_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Mode_TitleInputs, {
    locale?: "en";
}, {}>;
