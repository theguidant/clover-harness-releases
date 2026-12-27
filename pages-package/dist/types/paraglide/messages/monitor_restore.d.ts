export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_RestoreInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_RestoreInputs */
/**
* | output |
* | --- |
* | "Restore" |
*
* @param {Monitor_RestoreInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_restore: ((inputs?: Monitor_RestoreInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_RestoreInputs, {
    locale?: "en";
}, {}>;
