export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_HealthInputs = {
    health: NonNullable<unknown>;
    version: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ health: NonNullable<unknown>, version: NonNullable<unknown> }} Projects_HealthInputs */
/**
* | output |
* | --- |
* | "{health}, harness {version}" |
*
* @param {Projects_HealthInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_health: ((inputs: Projects_HealthInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_HealthInputs, {
    locale?: "en";
}, {}>;
