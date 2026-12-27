export type LocalizedString = import('../runtime.js').LocalizedString;
export type Derive_Check_HealthyInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Derive_Check_HealthyInputs */
/**
* | output |
* | --- |
* | "Healthy" |
*
* @param {Derive_Check_HealthyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const derive_check_healthy: ((inputs?: Derive_Check_HealthyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Derive_Check_HealthyInputs, {
    locale?: "en";
}, {}>;
