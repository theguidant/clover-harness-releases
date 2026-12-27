export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Commands_PlaceholderInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Settings_Commands_PlaceholderInputs */
/**
* | output |
* | --- |
* | "kubectl apply, terraform destroy" |
*
* @param {Settings_Commands_PlaceholderInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const settings_commands_placeholder: ((inputs?: Settings_Commands_PlaceholderInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Commands_PlaceholderInputs, {
    locale?: "en";
}, {}>;
