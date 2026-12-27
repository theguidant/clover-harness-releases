export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Names_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Names_PlaceholderInputs */
/**
* | output |
* | --- |
* | "checks, work-state" |
*
* @param {Settings_Names_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_names_placeholder: ((inputs?: Settings_Names_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Names_PlaceholderInputs, {
    locale?: "en";
}, {}>;
