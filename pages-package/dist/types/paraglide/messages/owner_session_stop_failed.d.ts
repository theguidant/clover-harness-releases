export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_Stop_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_Stop_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't stop the agent." |
*
* @param {Owner_Session_Stop_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_stop_failed: ((inputs?: Owner_Session_Stop_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_Stop_FailedInputs, {
    locale?: "en";
}, {}>;
