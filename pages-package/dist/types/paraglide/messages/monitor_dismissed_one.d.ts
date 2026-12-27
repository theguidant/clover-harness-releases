export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Dismissed_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Dismissed_OneInputs */
/**
* | output |
* | --- |
* | "Dismissed." |
*
* @param {Monitor_Dismissed_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_dismissed_one: ((inputs?: Monitor_Dismissed_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Dismissed_OneInputs, {
    locale?: "en";
}, {}>;
