export type LocalizedString = import('../runtime.js').LocalizedString;
export type Page_Now_AboutInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Page_Now_AboutInputs */
/**
* | output |
* | --- |
* | "What needs you, what is running and what was done today" |
*
* @param {Page_Now_AboutInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const page_now_about: ((inputs?: Page_Now_AboutInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_Now_AboutInputs, {
    locale?: "en";
}, {}>;
