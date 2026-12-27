export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Change_Status_OfInputs = {
    title: NonNullable<unknown>;
    state: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ title: NonNullable<unknown>, state: NonNullable<unknown> }} Monitor_Change_Status_OfInputs */
/**
* | output |
* | --- |
* | "Change status of {title}: {state}" |
*
* @param {Monitor_Change_Status_OfInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_change_status_of: ((inputs: Monitor_Change_Status_OfInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Change_Status_OfInputs, {
    locale?: "en";
}, {}>;
