export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_Send_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_Send_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't send the message." |
*
* @param {Owner_Session_Send_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_send_failed: ((inputs?: Owner_Session_Send_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_Send_FailedInputs, {
    locale?: "en";
}, {}>;
