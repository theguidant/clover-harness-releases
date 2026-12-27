export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_NoInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_NoInputs */
/**
* | output |
* | --- |
* | "No" |
*
* @param {Settings_NoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_no: ((inputs?: Settings_NoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_NoInputs, {
    locale?: "en";
}, {}>;
