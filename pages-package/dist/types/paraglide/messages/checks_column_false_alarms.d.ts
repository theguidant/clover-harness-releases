export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Column_False_AlarmsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Column_False_AlarmsInputs */
/**
* | output |
* | --- |
* | "False alarms" |
*
* @param {Checks_Column_False_AlarmsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_column_false_alarms: ((inputs?: Checks_Column_False_AlarmsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Column_False_AlarmsInputs, {
    locale?: "en";
}, {}>;
