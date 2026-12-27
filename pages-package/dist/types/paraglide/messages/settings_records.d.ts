export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_RecordsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_RecordsInputs */
/**
* | output |
* | --- |
* | "Rules and logs" |
*
* @param {Settings_RecordsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_records: ((inputs?: Settings_RecordsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_RecordsInputs, {
    locale?: "en";
}, {}>;
