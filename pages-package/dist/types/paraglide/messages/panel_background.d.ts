export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_BackgroundInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_BackgroundInputs */
/**
* | output |
* | --- |
* | "Background" |
*
* @param {Panel_BackgroundInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_background: ((inputs?: Panel_BackgroundInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_BackgroundInputs, {
    locale?: "en";
}, {}>;
