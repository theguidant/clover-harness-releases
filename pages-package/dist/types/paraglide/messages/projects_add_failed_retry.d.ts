export type LocalizedString = import('../runtime.js').LocalizedString;
export type Projects_Add_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Projects_Add_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't add the project. Try again." |
*
* @param {Projects_Add_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const projects_add_failed_retry: ((inputs?: Projects_Add_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Projects_Add_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
