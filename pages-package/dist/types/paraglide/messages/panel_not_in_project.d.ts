export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Not_In_ProjectInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Not_In_ProjectInputs */
/**
* | output |
* | --- |
* | "Not found in this project." |
*
* @param {Panel_Not_In_ProjectInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_not_in_project: ((inputs?: Panel_Not_In_ProjectInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Not_In_ProjectInputs, {
    locale?: "en";
}, {}>;
