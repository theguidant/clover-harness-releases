export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Always_On_PartsInputs = {
    parts: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ parts: NonNullable<unknown> }} Settings_Always_On_PartsInputs */
/**
* | output |
* | --- |
* | "Always on: {parts}" |
*
* @param {Settings_Always_On_PartsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_always_on_parts: ((inputs: Settings_Always_On_PartsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Always_On_PartsInputs, {
    locale?: "en";
}, {}>;
