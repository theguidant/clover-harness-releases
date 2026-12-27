export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Signal_WaitingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Signal_WaitingInputs */
/**
* | output |
* | --- |
* | "Waiting" |
*
* @param {Derive_Signal_WaitingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_signal_waiting: ((inputs?: Derive_Signal_WaitingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Signal_WaitingInputs, {
    locale?: "en";
}, {}>;
