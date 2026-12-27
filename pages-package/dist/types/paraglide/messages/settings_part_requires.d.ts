export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Part_RequiresInputs = {
    part: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ part: NonNullable<unknown> }} Settings_Part_RequiresInputs */
/**
* | output |
* | --- |
* | "Requires {part}" |
*
* @param {Settings_Part_RequiresInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_part_requires: ((inputs: Settings_Part_RequiresInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Part_RequiresInputs, {
    locale?: "en";
}, {}>;
