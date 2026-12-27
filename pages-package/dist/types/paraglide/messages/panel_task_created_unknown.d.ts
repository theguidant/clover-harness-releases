export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Task_Created_UnknownInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Task_Created_UnknownInputs */
/**
* | output |
* | --- |
* | "Created on an unknown date" |
*
* @param {Panel_Task_Created_UnknownInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_task_created_unknown: ((inputs?: Panel_Task_Created_UnknownInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Task_Created_UnknownInputs, {
    locale?: "en";
}, {}>;
