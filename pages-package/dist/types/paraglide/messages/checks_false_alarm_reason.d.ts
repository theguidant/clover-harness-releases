export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_ReasonInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_ReasonInputs */
/**
* | output |
* | --- |
* | "Reason" |
*
* @param {Checks_False_Alarm_ReasonInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_reason: ((inputs?: Checks_False_Alarm_ReasonInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_ReasonInputs, {
    locale?: "en";
}, {}>;
