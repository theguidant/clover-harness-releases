export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Legend_CommitInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Legend_CommitInputs */
/**
* | output |
* | --- |
* | "Commit" |
*
* @param {Trace_Legend_CommitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_legend_commit: ((inputs?: Trace_Legend_CommitInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_CommitInputs, {
    locale?: "en";
}, {}>;
