export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Before_First_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Before_First_MessageInputs */
/**
* | output |
* | --- |
* | "Before your first message in this session." |
*
* @param {Panel_Before_First_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_before_first_message: ((inputs?: Panel_Before_First_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Before_First_MessageInputs, {
    locale?: "en";
}, {}>;
