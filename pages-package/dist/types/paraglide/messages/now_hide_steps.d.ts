export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Hide_StepsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Hide_StepsInputs */
/**
* | output |
* | --- |
* | "Hide steps" |
*
* @param {Now_Hide_StepsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_hide_steps: ((inputs?: Now_Hide_StepsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Hide_StepsInputs, {
    locale?: "en";
}, {}>;
