export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_NoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_NoneInputs */
/**
* | output |
* | --- |
* | "No logs yet. Applications built here write to the logs folder." |
*
* @param {Logs_NoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_none: ((inputs?: Logs_NoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_NoneInputs, {
    locale?: "en";
}, {}>;
