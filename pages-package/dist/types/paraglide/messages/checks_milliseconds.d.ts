export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_MillisecondsInputs = {
    ms: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ ms: NonNullable<unknown> }} Checks_MillisecondsInputs */
/**
* | output |
* | --- |
* | "{ms} ms" |
*
* @param {Checks_MillisecondsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_milliseconds: ((inputs: Checks_MillisecondsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_MillisecondsInputs, {
    locale?: "en";
}, {}>;
