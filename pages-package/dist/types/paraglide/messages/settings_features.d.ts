export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_FeaturesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_FeaturesInputs */
/**
* | output |
* | --- |
* | "Features" |
*
* @param {Settings_FeaturesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_features: ((inputs?: Settings_FeaturesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_FeaturesInputs, {
    locale?: "en";
}, {}>;
