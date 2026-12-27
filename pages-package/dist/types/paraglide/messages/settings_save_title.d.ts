export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Save_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Save_TitleInputs */
/**
* | output |
* | --- |
* | "Save settings?" |
*
* @param {Settings_Save_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_save_title: ((inputs?: Settings_Save_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Save_TitleInputs, {
    locale?: "en";
}, {}>;
