export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Open_TurnInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Open_TurnInputs */
/**
* | output |
* | --- |
* | "Open turn" |
*
* @param {Panel_Open_TurnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_open_turn: ((inputs?: Panel_Open_TurnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Open_TurnInputs, {
    locale?: "en";
}, {}>;
