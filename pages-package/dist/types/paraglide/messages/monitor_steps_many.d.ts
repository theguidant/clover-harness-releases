export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Steps_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Monitor_Steps_ManyInputs */
/**
* | output |
* | --- |
* | "{count} steps" |
*
* @param {Monitor_Steps_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_steps_many: ((inputs: Monitor_Steps_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Steps_ManyInputs, {
    locale?: "en";
}, {}>;
