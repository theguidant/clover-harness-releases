export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_BlockedInputs = {
    ago: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ago: NonNullable<unknown> }} Now_BlockedInputs */
/**
* | output |
* | --- |
* | "Blocked {ago}" |
*
* @param {Now_BlockedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_blocked: ((inputs: Now_BlockedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_BlockedInputs, {
    locale?: "en";
}, {}>;
