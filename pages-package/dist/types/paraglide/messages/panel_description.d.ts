export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_DescriptionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_DescriptionInputs */
/**
* | output |
* | --- |
* | "Description" |
*
* @param {Panel_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_description: ((inputs?: Panel_DescriptionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_DescriptionInputs, {
    locale?: "en";
}, {}>;
