export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Search_EmptyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Search_EmptyInputs */
/**
* | output |
* | --- |
* | "No results." |
*
* @param {App_Search_EmptyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_search_empty: ((inputs?: App_Search_EmptyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Search_EmptyInputs, {
    locale?: "en";
}, {}>;
