export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_CorrectionsInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Settings_CorrectionsInputs */
/**
* | output |
* | --- |
* | "Corrections ({count})" |
*
* @param {Settings_CorrectionsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_corrections: ((inputs: Settings_CorrectionsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_CorrectionsInputs, {
    locale?: "en";
}, {}>;
