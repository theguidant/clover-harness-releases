export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_LeftInputs = {
    duration: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ duration: NonNullable<unknown> }} Monitor_LeftInputs */
/**
* | output |
* | --- |
* | "{duration} left" |
*
* @param {Monitor_LeftInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_left: ((inputs: Monitor_LeftInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_LeftInputs, {
    locale?: "en";
}, {}>;
