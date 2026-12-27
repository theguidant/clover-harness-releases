export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_TitleInputs */
/**
* | output |
* | --- |
* | "Projects" |
*
* @param {Projects_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_title: ((inputs?: Projects_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_TitleInputs, {
    locale?: "en";
}, {}>;
