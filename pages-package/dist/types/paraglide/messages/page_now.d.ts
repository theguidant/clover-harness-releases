export type LocalizedString = import('../runtime.js').LocalizedString;
export type Page_NowInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Page_NowInputs */
/**
* | output |
* | --- |
* | "Now" |
*
* @param {Page_NowInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const page_now: ((inputs?: Page_NowInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_NowInputs, {
    locale?: "en";
}, {}>;
