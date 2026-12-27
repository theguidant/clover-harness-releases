export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Always_OnInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Always_OnInputs */
/**
* | output |
* | --- |
* | "Always on" |
*
* @param {Settings_Always_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_always_on: ((inputs?: Settings_Always_OnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Always_OnInputs, {
    locale?: "en";
}, {}>;
