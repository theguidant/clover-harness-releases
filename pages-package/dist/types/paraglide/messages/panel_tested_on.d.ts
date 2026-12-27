export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Tested_OnInputs = {
    date: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ date: NonNullable<unknown> }} Panel_Tested_OnInputs */
/**
* | output |
* | --- |
* | "Tested on a failing example on {date}." |
*
* @param {Panel_Tested_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_tested_on: ((inputs: Panel_Tested_OnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Tested_OnInputs, {
    locale?: "en";
}, {}>;
