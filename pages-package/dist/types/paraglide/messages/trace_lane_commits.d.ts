export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Lane_CommitsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Lane_CommitsInputs */
/**
* | output |
* | --- |
* | "Commits" |
*
* @param {Trace_Lane_CommitsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_lane_commits: ((inputs?: Trace_Lane_CommitsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Lane_CommitsInputs, {
    locale?: "en";
}, {}>;
