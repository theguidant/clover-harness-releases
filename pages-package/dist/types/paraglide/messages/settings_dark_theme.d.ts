export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Dark_ThemeInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Dark_ThemeInputs */
/**
* | output |
* | --- |
* | "Dark theme" |
*
* @param {Settings_Dark_ThemeInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_dark_theme: ((inputs?: Settings_Dark_ThemeInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Dark_ThemeInputs, {
    locale?: "en";
}, {}>;
