export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Search_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Search_PlaceholderInputs */
/**
* | output |
* | --- |
* | "Task, chat, check or decision" |
*
* @param {App_Search_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_search_placeholder: ((inputs?: App_Search_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Search_PlaceholderInputs, {
    locale?: "en";
}, {}>;
