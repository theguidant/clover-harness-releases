export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_StepInputs = {
    place: NonNullable<unknown>;
    total: NonNullable<unknown>;
    title: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ place: NonNullable<unknown>, total: NonNullable<unknown>, title: NonNullable<unknown> }} Now_StepInputs */
/**
* | output |
* | --- |
* | "Step {place} of {total}: {title}" |
*
* @param {Now_StepInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_step: ((inputs: Now_StepInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_StepInputs, {
    locale?: "en";
}, {}>;
