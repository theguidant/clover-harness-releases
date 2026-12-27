export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_PercentInputs = {
    percent: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ percent: NonNullable<unknown> }} Checks_PercentInputs */
/**
* | output |
* | --- |
* | "{percent}%" |
*
* @param {Checks_PercentInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_percent: ((inputs: Checks_PercentInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_PercentInputs, {
    locale?: "en";
}, {}>;
