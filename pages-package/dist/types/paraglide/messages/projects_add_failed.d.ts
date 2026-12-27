export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Add_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Add_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't add the project." |
*
* @param {Projects_Add_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add_failed: ((inputs?: Projects_Add_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Add_FailedInputs, {
    locale?: "en";
}, {}>;
