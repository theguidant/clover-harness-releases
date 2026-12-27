export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Add_FolderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Add_FolderInputs */
/**
* | output |
* | --- |
* | "Folder" |
*
* @param {Projects_Add_FolderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add_folder: ((inputs?: Projects_Add_FolderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Add_FolderInputs, {
    locale?: "en";
}, {}>;
