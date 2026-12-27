export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_False_Alarms_Help_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Panel_False_Alarms_Help_ManyInputs */
/**
* | output |
* | --- |
* | "Each run the agent overrode counts, and each Corrections line that calls this check wrong. {count} overridden runs are listed under Runs." |
*
* @param {Panel_False_Alarms_Help_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_false_alarms_help_many: ((inputs: Panel_False_Alarms_Help_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_False_Alarms_Help_ManyInputs, {
    locale?: "en";
}, {}>;
