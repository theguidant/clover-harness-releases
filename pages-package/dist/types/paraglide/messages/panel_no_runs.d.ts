export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_No_RunsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_No_RunsInputs */
/**
* | output |
* | --- |
* | "No runs logged." |
*
* @param {Panel_No_RunsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_no_runs: ((inputs?: Panel_No_RunsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_No_RunsInputs, {
    locale?: "en";
}, {}>;
