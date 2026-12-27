export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Report_False_AlarmInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Report_False_AlarmInputs */
/**
* | output |
* | --- |
* | "Report false alarm" |
*
* @param {Checks_Report_False_AlarmInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_report_false_alarm: ((inputs?: Checks_Report_False_AlarmInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Report_False_AlarmInputs, {
    locale?: "en";
}, {}>;
