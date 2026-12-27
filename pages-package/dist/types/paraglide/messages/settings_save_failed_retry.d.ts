export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Save_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Save_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't save the settings. Try again." |
*
* @param {Settings_Save_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_save_failed_retry: ((inputs?: Settings_Save_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Save_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
