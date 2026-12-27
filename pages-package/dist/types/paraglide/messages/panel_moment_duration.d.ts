export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Moment_DurationInputs = {
    moment: NonNullable<unknown>;
    ms: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ moment: NonNullable<unknown>, ms: NonNullable<unknown> }} Panel_Moment_DurationInputs */
/**
* | output |
* | --- |
* | "{moment}, {ms} ms" |
*
* @param {Panel_Moment_DurationInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_moment_duration: ((inputs: Panel_Moment_DurationInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Moment_DurationInputs, {
    locale?: "en";
}, {}>;
