export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Dismiss_AllInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Dismiss_AllInputs */
/**
* | output |
* | --- |
* | "Dismiss all" |
*
* @param {Monitor_Dismiss_AllInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_dismiss_all: ((inputs?: Monitor_Dismiss_AllInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Dismiss_AllInputs, {
    locale?: "en";
}, {}>;
