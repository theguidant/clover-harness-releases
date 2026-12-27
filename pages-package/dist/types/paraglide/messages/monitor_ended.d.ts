export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_EndedInputs = {
    ago: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ago: NonNullable<unknown> }} Monitor_EndedInputs */
/**
* | output |
* | --- |
* | "Ended {ago}" |
*
* @param {Monitor_EndedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_ended: ((inputs: Monitor_EndedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_EndedInputs, {
    locale?: "en";
}, {}>;
