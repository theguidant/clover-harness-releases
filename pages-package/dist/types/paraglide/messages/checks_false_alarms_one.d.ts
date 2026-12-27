export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarms_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_False_Alarms_OneInputs */
/**
* | output |
* | --- |
* | "1 false alarm" |
*
* @param {Checks_False_Alarms_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarms_one: ((inputs?: Checks_False_Alarms_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarms_OneInputs, {
    locale?: "en";
}, {}>;
