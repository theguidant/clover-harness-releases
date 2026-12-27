export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Blocked_Action_MissingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Blocked_Action_MissingInputs */
/**
* | output |
* | --- |
* | "Not in this session's transcript." |
*
* @param {Panel_Blocked_Action_MissingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_blocked_action_missing: ((inputs?: Panel_Blocked_Action_MissingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Blocked_Action_MissingInputs, {
    locale?: "en";
}, {}>;
