export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_StartedInputs = {
    time: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ time: NonNullable<unknown> }} Panel_StartedInputs */
/**
* | output |
* | --- |
* | "Started {time}" |
*
* @param {Panel_StartedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_started: ((inputs: Panel_StartedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_StartedInputs, {
    locale?: "en";
}, {}>;
