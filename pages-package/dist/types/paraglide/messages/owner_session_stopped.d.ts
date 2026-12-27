export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_StoppedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_StoppedInputs */
/**
* | output |
* | --- |
* | "Agent stopped." |
*
* @param {Owner_Session_StoppedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_stopped: ((inputs?: Owner_Session_StoppedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_StoppedInputs, {
    locale?: "en";
}, {}>;
