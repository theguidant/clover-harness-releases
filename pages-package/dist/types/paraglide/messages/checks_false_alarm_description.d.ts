export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_DescriptionInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_DescriptionInputs */
/**
* | output |
* | --- |
* | "It's added to Corrections and counted against this check." |
*
* @param {Checks_False_Alarm_DescriptionInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_description: ((inputs?: Checks_False_Alarm_DescriptionInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_DescriptionInputs, {
    locale?: "en";
}, {}>;
