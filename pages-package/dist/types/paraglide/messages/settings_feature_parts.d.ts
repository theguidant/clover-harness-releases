export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Feature_PartsInputs = {
    feature: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ feature: NonNullable<unknown> }} Settings_Feature_PartsInputs */
/**
* | output |
* | --- |
* | "Show parts of {feature}" |
*
* @param {Settings_Feature_PartsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_feature_parts: ((inputs: Settings_Feature_PartsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Feature_PartsInputs, {
    locale?: "en";
}, {}>;
