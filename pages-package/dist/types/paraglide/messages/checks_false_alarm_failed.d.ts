export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't report the false alarm." |
*
* @param {Checks_False_Alarm_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_failed: ((inputs?: Checks_False_Alarm_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_FailedInputs, {
    locale?: "en";
}, {}>;
