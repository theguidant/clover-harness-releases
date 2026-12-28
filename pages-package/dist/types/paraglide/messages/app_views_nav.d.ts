export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_Views_NavInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_Views_NavInputs */
/**
* | output |
* | --- |
* | "Harness views" |
*
* @param {App_Views_NavInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_views_nav: ((inputs?: App_Views_NavInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_Views_NavInputs, {
    locale?: "en";
}, {}>;
