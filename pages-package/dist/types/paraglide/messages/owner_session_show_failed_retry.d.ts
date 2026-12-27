export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_Show_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_Show_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't show the session. Try again." |
*
* @param {Owner_Session_Show_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_show_failed_retry: ((inputs?: Owner_Session_Show_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_Show_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
