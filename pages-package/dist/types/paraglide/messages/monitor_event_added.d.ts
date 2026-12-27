export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Event_AddedInputs = {
    step: NonNullable<unknown>;
    title: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ step: NonNullable<unknown>, title: NonNullable<unknown> }} Monitor_Event_AddedInputs */
/**
* | output |
* | --- |
* | "Added step {step}: {title}" |
*
* @param {Monitor_Event_AddedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_event_added: ((inputs: Monitor_Event_AddedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Event_AddedInputs, {
    locale?: "en";
}, {}>;
