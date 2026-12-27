export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarm_TitleInputs = {
    check: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ check: NonNullable<unknown> }} Checks_False_Alarm_TitleInputs */
/**
* | output |
* | --- |
* | "Report a false alarm for {check}?" |
*
* @param {Checks_False_Alarm_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarm_title: ((inputs: Checks_False_Alarm_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarm_TitleInputs, {
    locale?: "en";
}, {}>;
