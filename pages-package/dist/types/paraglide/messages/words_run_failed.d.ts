export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Run_FailedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Run_FailedInputs */
/**
* | output |
* | --- |
* | "Hook failed" |
*
* @param {Words_Run_FailedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_run_failed: ((inputs?: Words_Run_FailedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Run_FailedInputs, {
    locale?: "en";
}, {}>;
