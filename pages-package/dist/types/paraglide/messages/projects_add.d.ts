export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_AddInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_AddInputs */
/**
* | output |
* | --- |
* | "Add project" |
*
* @param {Projects_AddInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add: ((inputs?: Projects_AddInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_AddInputs, {
    locale?: "en";
}, {}>;
