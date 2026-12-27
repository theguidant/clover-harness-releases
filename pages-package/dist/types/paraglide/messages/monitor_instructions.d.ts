export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_InstructionsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_InstructionsInputs */
/**
* | output |
* | --- |
* | "Instructions" |
*
* @param {Monitor_InstructionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_instructions: ((inputs?: Monitor_InstructionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_InstructionsInputs, {
    locale?: "en";
}, {}>;
