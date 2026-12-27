export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't report the false alarm. Try again." |
*
* @param {Checks_False_Alarm_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_failed_retry: ((inputs?: Checks_False_Alarm_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
