export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Message_Not_RecordedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Message_Not_RecordedInputs */
/**
* | output |
* | --- |
* | "Not recorded. Older runs don't keep it." |
*
* @param {Panel_Message_Not_RecordedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_message_not_recorded: ((inputs?: Panel_Message_Not_RecordedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Message_Not_RecordedInputs, {
    locale?: "en";
}, {}>;
