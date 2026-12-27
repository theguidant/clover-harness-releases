export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_False_Alarms_Help_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_False_Alarms_Help_OneInputs */
/**
* | output |
* | --- |
* | "Each run the agent overrode counts, and each Corrections line that calls this check wrong. 1 overridden run is listed under Runs." |
*
* @param {Panel_False_Alarms_Help_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_false_alarms_help_one: ((inputs?: Panel_False_Alarms_Help_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_False_Alarms_Help_OneInputs, {
    locale?: "en";
}, {}>;
