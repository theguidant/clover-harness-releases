export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Read_FailedInputs = {
    message: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ message: NonNullable<unknown> }} Settings_Read_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't read the settings. {message}" |
*
* @param {Settings_Read_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_read_failed: ((inputs: Settings_Read_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Read_FailedInputs, {
    locale?: "en";
}, {}>;
