export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_ViewsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_ViewsInputs */
/**
* | output |
* | --- |
* | "Views" |
*
* @param {App_ViewsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_views: ((inputs?: App_ViewsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_ViewsInputs, {
    locale?: "en";
}, {}>;
