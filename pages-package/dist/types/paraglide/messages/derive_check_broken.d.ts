export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_BrokenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_BrokenInputs */
/**
* | output |
* | --- |
* | "Fails its test" |
*
* @param {Derive_Check_BrokenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_broken: ((inputs?: Derive_Check_BrokenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_BrokenInputs, {
    locale?: "en";
}, {}>;
