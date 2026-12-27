export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Mode_SinceInputs = {
    date: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ date: NonNullable<unknown> }} Setup_Mode_SinceInputs */
/**
* | output |
* | --- |
* | "Since {date}" |
*
* @param {Setup_Mode_SinceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_mode_since: ((inputs: Setup_Mode_SinceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Mode_SinceInputs, {
    locale?: "en";
}, {}>;
