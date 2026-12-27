export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarm_PlaceholderInputs */
/**
* | output |
* | --- |
* | "The dash was inside a quote." |
*
* @param {Checks_False_Alarm_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_placeholder: ((inputs?: Checks_False_Alarm_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_PlaceholderInputs, {
    locale?: "en";
}, {}>;
