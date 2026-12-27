export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_Show_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_Show_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't show the session." |
*
* @param {Owner_Session_Show_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_show_failed: ((inputs?: Owner_Session_Show_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_Show_FailedInputs, {
    locale?: "en";
}, {}>;
