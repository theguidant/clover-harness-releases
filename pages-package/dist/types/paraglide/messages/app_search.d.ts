export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_SearchInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_SearchInputs */
/**
* | output |
* | --- |
* | "Search" |
*
* @param {App_SearchInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_search: ((inputs?: App_SearchInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_SearchInputs, {
    locale?: "en";
}, {}>;
