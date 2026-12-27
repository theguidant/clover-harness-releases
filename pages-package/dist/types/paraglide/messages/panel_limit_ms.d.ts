export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Limit_MsInputs = {
    ms: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ms: NonNullable<unknown> }} Panel_Limit_MsInputs */
/**
* | output |
* | --- |
* | "Limit {ms} ms" |
*
* @param {Panel_Limit_MsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_limit_ms: ((inputs: Panel_Limit_MsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Limit_MsInputs, {
    locale?: "en";
}, {}>;
