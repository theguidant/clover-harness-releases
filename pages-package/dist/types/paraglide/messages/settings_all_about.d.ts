export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_All_AboutInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_All_AboutInputs */
/**
* | output |
* | --- |
* | "Choose a project at the top to see its features and rules." |
*
* @param {Settings_All_AboutInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_all_about: ((inputs?: Settings_All_AboutInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_All_AboutInputs, {
    locale?: "en";
}, {}>;
