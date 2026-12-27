export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Column_Mean_TimeInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Column_Mean_TimeInputs */
/**
* | output |
* | --- |
* | "Mean time" |
*
* @param {Checks_Column_Mean_TimeInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_column_mean_time: ((inputs?: Checks_Column_Mean_TimeInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Column_Mean_TimeInputs, {
    locale?: "en";
}, {}>;
