export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Signal_WorkingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Signal_WorkingInputs */
/**
* | output |
* | --- |
* | "Working" |
*
* @param {Derive_Signal_WorkingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_signal_working: ((inputs?: Derive_Signal_WorkingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Signal_WorkingInputs, {
    locale?: "en";
}, {}>;
