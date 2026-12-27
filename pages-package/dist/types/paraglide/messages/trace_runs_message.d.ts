export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Runs_MessageInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Trace_Runs_MessageInputs */
/**
* | output |
* | --- |
* | "Message to the agent" |
*
* @param {Trace_Runs_MessageInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_runs_message: ((inputs?: Trace_Runs_MessageInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Runs_MessageInputs, {
    locale?: "en";
}, {}>;
