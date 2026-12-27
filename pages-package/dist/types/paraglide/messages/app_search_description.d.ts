export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Search_DescriptionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Search_DescriptionInputs */
/**
* | output |
* | --- |
* | "Search pages, chats, tasks, checks and decisions." |
*
* @param {App_Search_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_search_description: ((inputs?: App_Search_DescriptionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Search_DescriptionInputs, {
    locale?: "en";
}, {}>;
