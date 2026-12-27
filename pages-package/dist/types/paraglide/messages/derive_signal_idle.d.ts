export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Signal_IdleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Signal_IdleInputs */
/**
* | output |
* | --- |
* | "Idle" |
*
* @param {Derive_Signal_IdleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_signal_idle: ((inputs?: Derive_Signal_IdleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Signal_IdleInputs, {
    locale?: "en";
}, {}>;
