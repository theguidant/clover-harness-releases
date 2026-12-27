export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Legend_BlockedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Legend_BlockedInputs */
/**
* | output |
* | --- |
* | "Blocked" |
*
* @param {Trace_Legend_BlockedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_legend_blocked: ((inputs?: Trace_Legend_BlockedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_BlockedInputs, {
    locale?: "en";
}, {}>;
