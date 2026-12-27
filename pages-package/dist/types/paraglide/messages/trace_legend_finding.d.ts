export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Legend_FindingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Legend_FindingInputs */
/**
* | output |
* | --- |
* | "Finding" |
*
* @param {Trace_Legend_FindingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_legend_finding: ((inputs?: Trace_Legend_FindingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_FindingInputs, {
    locale?: "en";
}, {}>;
