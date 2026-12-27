export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_NeverInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_NeverInputs */
/**
* | output |
* | --- |
* | "never" |
*
* @param {Derive_NeverInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_never: ((inputs?: Derive_NeverInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_NeverInputs, {
    locale?: "en";
}, {}>;
