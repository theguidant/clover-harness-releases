export type LocalizedString = import('../runtime.js').LocalizedString;
export type Logs_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Logs_FailedInputs */
/**
* | output |
* | --- |
* | "Couldn't clear the logs." |
*
* @param {Logs_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const logs_failed: ((inputs?: Logs_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Logs_FailedInputs, {
    locale?: "en";
}, {}>;
