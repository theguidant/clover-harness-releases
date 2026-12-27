export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Message_NumberInputs = {
    number: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ number: NonNullable<unknown> }} Panel_Message_NumberInputs */
/**
* | output |
* | --- |
* | "Message {number}" |
*
* @param {Panel_Message_NumberInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_message_number: ((inputs: Panel_Message_NumberInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Message_NumberInputs, {
    locale?: "en";
}, {}>;
