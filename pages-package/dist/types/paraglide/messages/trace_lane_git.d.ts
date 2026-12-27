export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Lane_GitInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Lane_GitInputs */
/**
* | output |
* | --- |
* | "Git" |
*
* @param {Trace_Lane_GitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_lane_git: ((inputs?: Trace_Lane_GitInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Lane_GitInputs, {
    locale?: "en";
}, {}>;
