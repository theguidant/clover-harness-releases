export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Parts_OnInputs = {
    on: NonNullable<unknown>;
    all: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ on: NonNullable<unknown>, all: NonNullable<unknown> }} Settings_Parts_OnInputs */
/**
* | output |
* | --- |
* | "{on} of {all} on" |
*
* @param {Settings_Parts_OnInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_parts_on: ((inputs: Settings_Parts_OnInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Parts_OnInputs, {
    locale?: "en";
}, {}>;
