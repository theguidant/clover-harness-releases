export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_DoingInputs = {
    what: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ what: NonNullable<unknown> }} Monitor_DoingInputs */
/**
* | output |
* | --- |
* | "Now: {what}" |
*
* @param {Monitor_DoingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_doing: ((inputs: Monitor_DoingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_DoingInputs, {
    locale?: "en";
}, {}>;
