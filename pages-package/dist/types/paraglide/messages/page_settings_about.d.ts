export type LocalizedString = import('../runtime.js').LocalizedString;
export type Page_Settings_AboutInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Page_Settings_AboutInputs */
/**
* | output |
* | --- |
* | "Projects, checks, features and this computer" |
*
* @param {Page_Settings_AboutInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const page_settings_about: ((inputs?: Page_Settings_AboutInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_Settings_AboutInputs, {
    locale?: "en";
}, {}>;
