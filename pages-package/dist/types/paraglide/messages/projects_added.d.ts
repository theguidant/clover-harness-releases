export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_AddedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_AddedInputs */
/**
* | output |
* | --- |
* | "Project added." |
*
* @param {Projects_AddedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_added: ((inputs?: Projects_AddedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_AddedInputs, {
    locale?: "en";
}, {}>;
