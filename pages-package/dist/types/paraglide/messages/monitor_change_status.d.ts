export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Change_StatusInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Monitor_Change_StatusInputs */
/**
* | output |
* | --- |
* | "Change status" |
*
* @param {Monitor_Change_StatusInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_change_status: ((inputs?: Monitor_Change_StatusInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Change_StatusInputs, {
    locale?: "en";
}, {}>;
