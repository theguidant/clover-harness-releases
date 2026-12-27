export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_No_Message_TerminalInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_No_Message_TerminalInputs */
/**
* | output |
* | --- |
* | "None. A commit from the terminal started this check." |
*
* @param {Panel_No_Message_TerminalInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_no_message_terminal: ((inputs?: Panel_No_Message_TerminalInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_No_Message_TerminalInputs, {
    locale?: "en";
}, {}>;
