export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Blocked_ActionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Blocked_ActionInputs */
/**
* | output |
* | --- |
* | "Blocked action" |
*
* @param {Panel_Blocked_ActionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_blocked_action: ((inputs?: Panel_Blocked_ActionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Blocked_ActionInputs, {
    locale?: "en";
}, {}>;
