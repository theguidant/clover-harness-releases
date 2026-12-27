export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Stopped_Mid_WorkInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Stopped_Mid_WorkInputs */
/**
* | output |
* | --- |
* | "The agent stopped before the work was done." |
*
* @param {Now_Stopped_Mid_WorkInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_stopped_mid_work: ((inputs?: Now_Stopped_Mid_WorkInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Stopped_Mid_WorkInputs, {
    locale?: "en";
}, {}>;
