export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_PausedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_PausedInputs */
/**
* | output |
* | --- |
* | "Agent paused." |
*
* @param {Owner_Session_PausedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_paused: ((inputs?: Owner_Session_PausedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_PausedInputs, {
    locale?: "en";
}, {}>;
