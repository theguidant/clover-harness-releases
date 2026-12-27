export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Repository_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Repository_PlaceholderInputs */
/**
* | output |
* | --- |
* | "owner/name" |
*
* @param {Settings_Repository_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_repository_placeholder: ((inputs?: Settings_Repository_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Repository_PlaceholderInputs, {
    locale?: "en";
}, {}>;
