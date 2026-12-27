export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Count_OfInputs = {
    done: NonNullable<unknown>;
    total: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ done: NonNullable<unknown>, total: NonNullable<unknown> }} Monitor_Count_OfInputs */
/**
* | output |
* | --- |
* | "{done} of {total}" |
*
* @param {Monitor_Count_OfInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_count_of: ((inputs: Monitor_Count_OfInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Count_OfInputs, {
    locale?: "en";
}, {}>;
