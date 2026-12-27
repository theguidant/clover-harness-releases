export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Dismissed_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Monitor_Dismissed_ManyInputs */
/**
* | output |
* | --- |
* | "{count} items dismissed." |
*
* @param {Monitor_Dismissed_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_dismissed_many: ((inputs: Monitor_Dismissed_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Dismissed_ManyInputs, {
    locale?: "en";
}, {}>;
