export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Just_NowInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Just_NowInputs */
/**
* | output |
* | --- |
* | "just now" |
*
* @param {Derive_Just_NowInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_just_now: ((inputs?: Derive_Just_NowInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Just_NowInputs, {
    locale?: "en";
}, {}>;
