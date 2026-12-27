export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Hours_MinutesInputs = {
    hours: NonNullable<unknown>;
    minutes: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ hours: NonNullable<unknown>, minutes: NonNullable<unknown> }} Derive_Hours_MinutesInputs */
/**
* | output |
* | --- |
* | "{hours}h {minutes}m" |
*
* @param {Derive_Hours_MinutesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_hours_minutes: ((inputs: Derive_Hours_MinutesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Hours_MinutesInputs, {
    locale?: "en";
}, {}>;
