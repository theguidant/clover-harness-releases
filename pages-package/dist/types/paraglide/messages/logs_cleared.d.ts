export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_ClearedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_ClearedInputs */
/**
* | output |
* | --- |
* | "Logs cleared." |
*
* @param {Logs_ClearedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_cleared: ((inputs?: Logs_ClearedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_ClearedInputs, {
    locale?: "en";
}, {}>;
