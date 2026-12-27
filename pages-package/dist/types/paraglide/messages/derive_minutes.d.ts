export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_MinutesInputs = {
    minutes: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ minutes: NonNullable<unknown> }} Derive_MinutesInputs */
/**
* | output |
* | --- |
* | "{minutes}m" |
*
* @param {Derive_MinutesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_minutes: ((inputs: Derive_MinutesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_MinutesInputs, {
    locale?: "en";
}, {}>;
