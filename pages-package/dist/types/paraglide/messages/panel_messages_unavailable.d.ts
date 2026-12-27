export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Messages_UnavailableInputs = {
    said: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ said: NonNullable<unknown> }} Panel_Messages_UnavailableInputs */
/**
* | output |
* | --- |
* | "Messages aren't available for this session. {said}" |
*
* @param {Panel_Messages_UnavailableInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_messages_unavailable: ((inputs: Panel_Messages_UnavailableInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Messages_UnavailableInputs, {
    locale?: "en";
}, {}>;
