export type LocalizedString = import('../runtime.js').LocalizedString;
export type Monitor_Event_StepInputs = {
    state: NonNullable<unknown>;
    step: NonNullable<unknown>;
    title: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ state: NonNullable<unknown>, step: NonNullable<unknown>, title: NonNullable<unknown> }} Monitor_Event_StepInputs */
/**
* | output |
* | --- |
* | "{state}: step {step}, {title}" |
*
* @param {Monitor_Event_StepInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const monitor_event_step: ((inputs: Monitor_Event_StepInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Monitor_Event_StepInputs, {
    locale?: "en";
}, {}>;
