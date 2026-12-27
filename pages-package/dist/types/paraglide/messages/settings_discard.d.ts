export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_DiscardInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_DiscardInputs */
/**
* | output |
* | --- |
* | "Discard changes" |
*
* @param {Settings_DiscardInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_discard: ((inputs?: Settings_DiscardInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_DiscardInputs, {
    locale?: "en";
}, {}>;
