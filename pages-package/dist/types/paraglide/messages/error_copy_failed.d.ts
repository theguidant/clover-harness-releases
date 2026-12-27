export type LocalizedString = import('../runtime.js').LocalizedString;
export type Error_Copy_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Copy_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't copy the error." |
*
* @param {Error_Copy_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const error_copy_failed: ((inputs?: Error_Copy_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Error_Copy_FailedInputs, {
    locale?: "en";
}, {}>;
