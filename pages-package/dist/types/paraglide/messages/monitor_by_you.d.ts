export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_By_YouInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_By_YouInputs */
/**
* | output |
* | --- |
* | "By you" |
*
* @param {Monitor_By_YouInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_by_you: ((inputs?: Monitor_By_YouInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_By_YouInputs, {
    locale?: "en";
}, {}>;
