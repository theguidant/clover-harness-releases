export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_NoisyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_NoisyInputs */
/**
* | output |
* | --- |
* | "Too many false alarms" |
*
* @param {Derive_Check_NoisyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_noisy: ((inputs?: Derive_Check_NoisyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_NoisyInputs, {
    locale?: "en";
}, {}>;
