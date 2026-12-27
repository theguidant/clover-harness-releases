export type LocalizedString = import('../runtime.js').LocalizedString;
export type Error_CopiedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_CopiedInputs */
/**
* | output |
* | --- |
* | "Error copied." |
*
* @param {Error_CopiedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const error_copied: ((inputs?: Error_CopiedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Error_CopiedInputs, {
    locale?: "en";
}, {}>;
