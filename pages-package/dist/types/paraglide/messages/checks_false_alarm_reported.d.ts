export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_ReportedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_ReportedInputs */
/**
* | output |
* | --- |
* | "False alarm reported." |
*
* @param {Checks_False_Alarm_ReportedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_reported: ((inputs?: Checks_False_Alarm_ReportedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_ReportedInputs, {
    locale?: "en";
}, {}>;
