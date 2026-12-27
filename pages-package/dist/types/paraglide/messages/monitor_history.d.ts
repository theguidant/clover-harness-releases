export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_HistoryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_HistoryInputs */
/**
* | output |
* | --- |
* | "History" |
*
* @param {Monitor_HistoryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_history: ((inputs?: Monitor_HistoryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_HistoryInputs, {
    locale?: "en";
}, {}>;
