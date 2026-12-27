export type LocalizedString = import('../runtime.js').LocalizedString;
export type App_BrandInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} App_BrandInputs */
/**
* | output |
* | --- |
* | "Clover Harness" |
*
* @param {App_BrandInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const app_brand: ((inputs?: App_BrandInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<App_BrandInputs, {
    locale?: "en";
}, {}>;
