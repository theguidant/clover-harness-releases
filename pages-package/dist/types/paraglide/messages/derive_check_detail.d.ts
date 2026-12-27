export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_DetailInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_DetailInputs */
/**
* | output |
* | --- |
* | "Fix the check, run it at a later moment, or turn it off." |
*
* @param {Derive_Check_DetailInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_detail: ((inputs?: Derive_Check_DetailInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_DetailInputs, {
    locale?: "en";
}, {}>;
