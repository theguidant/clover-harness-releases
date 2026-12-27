export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Waits_ForInputs = {
    what: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ what: NonNullable<unknown> }} Monitor_Waits_ForInputs */
/**
* | output |
* | --- |
* | "Waiting for: {what}" |
*
* @param {Monitor_Waits_ForInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_waits_for: ((inputs: Monitor_Waits_ForInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Waits_ForInputs, {
    locale?: "en";
}, {}>;
