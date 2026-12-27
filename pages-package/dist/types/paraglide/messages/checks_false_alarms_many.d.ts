export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_False_Alarms_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Checks_False_Alarms_ManyInputs */
/**
* | output |
* | --- |
* | "{count} false alarms" |
*
* @param {Checks_False_Alarms_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_false_alarms_many: ((inputs: Checks_False_Alarms_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_False_Alarms_ManyInputs, {
    locale?: "en";
}, {}>;
