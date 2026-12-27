export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_SaveInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_SaveInputs */
/**
* | output |
* | --- |
* | "Save settings" |
*
* @param {Settings_SaveInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_save: ((inputs?: Settings_SaveInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_SaveInputs, {
    locale?: "en";
}, {}>;
