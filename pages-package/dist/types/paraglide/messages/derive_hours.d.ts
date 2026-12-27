export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_HoursInputs = {
    hours: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ hours: NonNullable<unknown> }} Derive_HoursInputs */
/**
* | output |
* | --- |
* | "{hours}h" |
*
* @param {Derive_HoursInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_hours: ((inputs: Derive_HoursInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_HoursInputs, {
    locale?: "en";
}, {}>;
