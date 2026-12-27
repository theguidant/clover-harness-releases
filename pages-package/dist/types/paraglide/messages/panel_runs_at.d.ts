export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Runs_AtInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Runs_AtInputs */
/**
* | output |
* | --- |
* | "Runs at" |
*
* @param {Panel_Runs_AtInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_runs_at: ((inputs?: Panel_Runs_AtInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Runs_AtInputs, {
    locale?: "en";
}, {}>;
