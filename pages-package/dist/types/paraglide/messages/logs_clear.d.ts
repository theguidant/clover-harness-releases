export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_ClearInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_ClearInputs */
/**
* | output |
* | --- |
* | "Clear logs" |
*
* @param {Logs_ClearInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_clear: ((inputs?: Logs_ClearInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_ClearInputs, {
    locale?: "en";
}, {}>;
