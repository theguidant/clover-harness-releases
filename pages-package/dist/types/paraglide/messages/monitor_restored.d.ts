export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_RestoredInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_RestoredInputs */
/**
* | output |
* | --- |
* | "Restored." |
*
* @param {Monitor_RestoredInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_restored: ((inputs?: Monitor_RestoredInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_RestoredInputs, {
    locale?: "en";
}, {}>;
