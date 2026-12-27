export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Run_Show_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Run_Show_MessageInputs */
/**
* | output |
* | --- |
* | "Show message" |
*
* @param {Panel_Run_Show_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_run_show_message: ((inputs?: Panel_Run_Show_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Run_Show_MessageInputs, {
    locale?: "en";
}, {}>;
