export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Quiet_ForInputs = {
    duration: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ duration: NonNullable<unknown> }} Now_Quiet_ForInputs */
/**
* | output |
* | --- |
* | "Quiet for {duration}" |
*
* @param {Now_Quiet_ForInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_quiet_for: ((inputs: Now_Quiet_ForInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Quiet_ForInputs, {
    locale?: "en";
}, {}>;
