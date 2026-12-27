export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Add_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Add_PlaceholderInputs */
/**
* | output |
* | --- |
* | "/Users/you/projects/shop" |
*
* @param {Projects_Add_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add_placeholder: ((inputs?: Projects_Add_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Add_PlaceholderInputs, {
    locale?: "en";
}, {}>;
