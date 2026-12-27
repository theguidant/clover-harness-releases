export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Show_StepsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Show_StepsInputs */
/**
* | output |
* | --- |
* | "Show steps" |
*
* @param {Now_Show_StepsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_show_steps: ((inputs?: Now_Show_StepsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Show_StepsInputs, {
    locale?: "en";
}, {}>;
