export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_SubtasksInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_SubtasksInputs */
/**
* | output |
* | --- |
* | "Subtasks" |
*
* @param {Panel_SubtasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_subtasks: ((inputs?: Panel_SubtasksInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_SubtasksInputs, {
    locale?: "en";
}, {}>;
