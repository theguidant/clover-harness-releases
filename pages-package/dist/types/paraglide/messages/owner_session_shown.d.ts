export type LocalizedString = import('../runtime.js').LocalizedString;
export type Owner_Session_ShownInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Owner_Session_ShownInputs */
/**
* | output |
* | --- |
* | "Session shown." |
*
* @param {Owner_Session_ShownInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const owner_session_shown: ((inputs?: Owner_Session_ShownInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Owner_Session_ShownInputs, {
    locale?: "en";
}, {}>;
