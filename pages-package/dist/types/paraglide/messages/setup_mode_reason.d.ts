export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Mode_ReasonInputs = {
    reason: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ reason: NonNullable<unknown> }} Setup_Mode_ReasonInputs */
/**
* | output |
* | --- |
* | "Reason: {reason}" |
*
* @param {Setup_Mode_ReasonInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_mode_reason: ((inputs: Setup_Mode_ReasonInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Mode_ReasonInputs, {
    locale?: "en";
}, {}>;
