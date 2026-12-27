export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_TitleInputs */
/**
* | output |
* | --- |
* | "Application logs" |
*
* @param {Logs_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_title: ((inputs?: Logs_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_TitleInputs, {
    locale?: "en";
}, {}>;
