export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Run_Hide_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Run_Hide_MessageInputs */
/**
* | output |
* | --- |
* | "Hide message" |
*
* @param {Panel_Run_Hide_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_run_hide_message: ((inputs?: Panel_Run_Hide_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Run_Hide_MessageInputs, {
    locale?: "en";
}, {}>;
