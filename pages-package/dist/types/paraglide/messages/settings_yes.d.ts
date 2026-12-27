export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_YesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_YesInputs */
/**
* | output |
* | --- |
* | "Yes" |
*
* @param {Settings_YesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_yes: ((inputs?: Settings_YesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_YesInputs, {
    locale?: "en";
}, {}>;
