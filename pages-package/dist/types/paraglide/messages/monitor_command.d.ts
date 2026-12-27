export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_CommandInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_CommandInputs */
/**
* | output |
* | --- |
* | "Command" |
*
* @param {Monitor_CommandInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_command: ((inputs?: Monitor_CommandInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_CommandInputs, {
    locale?: "en";
}, {}>;
