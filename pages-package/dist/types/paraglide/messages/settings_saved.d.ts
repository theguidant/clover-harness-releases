export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_SavedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_SavedInputs */
/**
* | output |
* | --- |
* | "Settings saved." |
*
* @param {Settings_SavedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_saved: ((inputs?: Settings_SavedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_SavedInputs, {
    locale?: "en";
}, {}>;
