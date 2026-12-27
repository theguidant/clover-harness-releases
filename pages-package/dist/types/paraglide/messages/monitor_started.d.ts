export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_StartedInputs = {
    ago: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ago: NonNullable<unknown> }} Monitor_StartedInputs */
/**
* | output |
* | --- |
* | "Started {ago}" |
*
* @param {Monitor_StartedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_started: ((inputs: Monitor_StartedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_StartedInputs, {
    locale?: "en";
}, {}>;
