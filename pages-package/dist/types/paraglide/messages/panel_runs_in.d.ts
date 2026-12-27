export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Runs_InInputs = {
    host: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ host: NonNullable<unknown> }} Panel_Runs_InInputs */
/**
* | output |
* | --- |
* | "Runs in {host}" |
*
* @param {Panel_Runs_InInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_runs_in: ((inputs: Panel_Runs_InInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Runs_InInputs, {
    locale?: "en";
}, {}>;
