export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Legend_PassedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Legend_PassedInputs */
/**
* | output |
* | --- |
* | "Passed" |
*
* @param {Trace_Legend_PassedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_legend_passed: ((inputs?: Trace_Legend_PassedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_PassedInputs, {
    locale?: "en";
}, {}>;
