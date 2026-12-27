export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_LatestInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_LatestInputs */
/**
* | output |
* | --- |
* | "Latest activity" |
*
* @param {Monitor_LatestInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_latest: ((inputs?: Monitor_LatestInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_LatestInputs, {
    locale?: "en";
}, {}>;
