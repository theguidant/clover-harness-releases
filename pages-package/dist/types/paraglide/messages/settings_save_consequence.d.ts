export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Save_ConsequenceInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Save_ConsequenceInputs */
/**
* | output |
* | --- |
* | "Setup runs again and overwrites the files it manages." |
*
* @param {Settings_Save_ConsequenceInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_save_consequence: ((inputs?: Settings_Save_ConsequenceInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Save_ConsequenceInputs, {
    locale?: "en";
}, {}>;
