export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_SentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_SentInputs */
/**
* | output |
* | --- |
* | "Message sent." |
*
* @param {Owner_Session_SentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_sent: ((inputs?: Owner_Session_SentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_SentInputs, {
    locale?: "en";
}, {}>;
