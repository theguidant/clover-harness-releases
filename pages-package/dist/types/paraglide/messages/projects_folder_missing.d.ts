export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Folder_MissingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Folder_MissingInputs */
/**
* | output |
* | --- |
* | "Folder not found. It was moved or deleted." |
*
* @param {Projects_Folder_MissingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_folder_missing: ((inputs?: Projects_Folder_MissingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Folder_MissingInputs, {
    locale?: "en";
}, {}>;
