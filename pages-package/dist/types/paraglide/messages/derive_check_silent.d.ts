export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_SilentInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_SilentInputs */
/**
* | output |
* | --- |
* | "No findings yet" |
*
* @param {Derive_Check_SilentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_silent: ((inputs?: Derive_Check_SilentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_SilentInputs, {
    locale?: "en";
}, {}>;
