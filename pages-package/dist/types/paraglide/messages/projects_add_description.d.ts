export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Add_DescriptionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Add_DescriptionInputs */
/**
* | output |
* | --- |
* | "Projects are added automatically when setup runs. Add one here if it was set up with an older harness." |
*
* @param {Projects_Add_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add_description: ((inputs?: Projects_Add_DescriptionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Add_DescriptionInputs, {
    locale?: "en";
}, {}>;
