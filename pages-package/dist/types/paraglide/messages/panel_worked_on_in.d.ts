export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Worked_On_InInputs = {
    name: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ name: NonNullable<unknown> }} Panel_Worked_On_InInputs */
/**
* | output |
* | --- |
* | "Chat: {name}" |
*
* @param {Panel_Worked_On_InInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_worked_on_in: ((inputs: Panel_Worked_On_InInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Worked_On_InInputs, {
    locale?: "en";
}, {}>;
