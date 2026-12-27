export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Kind_CommandInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Kind_CommandInputs */
/**
* | output |
* | --- |
* | "Background command" |
*
* @param {Monitor_Kind_CommandInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_kind_command: ((inputs?: Monitor_Kind_CommandInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Kind_CommandInputs, {
    locale?: "en";
}, {}>;
