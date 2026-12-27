export type LocalizedString = import('../runtime.js').LocalizedString;
export type Trace_Lane_BlockedInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Trace_Lane_BlockedInputs */
/**
* | output |
* | --- |
* | "{count} blocked" |
*
* @param {Trace_Lane_BlockedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const trace_lane_blocked: ((inputs: Trace_Lane_BlockedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Lane_BlockedInputs, {
    locale?: "en";
}, {}>;
