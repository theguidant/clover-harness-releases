export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Range_AllInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Range_AllInputs */
/**
* | output |
* | --- |
* | "All" |
*
* @param {Trace_Range_AllInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_range_all: ((inputs?: Trace_Range_AllInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Range_AllInputs, {
    locale?: "en";
}, {}>;
