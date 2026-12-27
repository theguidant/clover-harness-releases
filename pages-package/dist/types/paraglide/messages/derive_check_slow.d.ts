export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_SlowInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_SlowInputs */
/**
* | output |
* | --- |
* | "Over time limit" |
*
* @param {Derive_Check_SlowInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_slow: ((inputs?: Derive_Check_SlowInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_SlowInputs, {
    locale?: "en";
}, {}>;
