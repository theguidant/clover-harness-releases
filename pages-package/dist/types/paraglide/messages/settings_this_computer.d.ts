export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_This_ComputerInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_This_ComputerInputs */
/**
* | output |
* | --- |
* | "This computer" |
*
* @param {Settings_This_ComputerInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_this_computer: ((inputs?: Settings_This_ComputerInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_This_ComputerInputs, {
    locale?: "en";
}, {}>;
