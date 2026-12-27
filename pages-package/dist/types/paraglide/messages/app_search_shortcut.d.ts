export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Search_ShortcutInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Search_ShortcutInputs */
/**
* | output |
* | --- |
* | "⌘K" |
*
* @param {App_Search_ShortcutInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_search_shortcut: ((inputs?: App_Search_ShortcutInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Search_ShortcutInputs, {
    locale?: "en";
}, {}>;
