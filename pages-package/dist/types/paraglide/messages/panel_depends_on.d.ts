export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Depends_OnInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Depends_OnInputs */
/**
* | output |
* | --- |
* | "Depends on" |
*
* @param {Panel_Depends_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_depends_on: ((inputs?: Panel_Depends_OnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Depends_OnInputs, {
    locale?: "en";
}, {}>;
