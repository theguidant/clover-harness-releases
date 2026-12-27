export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Your_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Your_MessageInputs */
/**
* | output |
* | --- |
* | "Your message" |
*
* @param {Panel_Your_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_your_message: ((inputs?: Panel_Your_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Your_MessageInputs, {
    locale?: "en";
}, {}>;
