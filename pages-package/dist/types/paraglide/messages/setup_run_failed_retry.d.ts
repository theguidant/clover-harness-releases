export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Run_Failed_RetryInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Run_Failed_RetryInputs */
/**
* | output |
* | --- |
* | "Couldn't run setup. Try again." |
*
* @param {Setup_Run_Failed_RetryInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_run_failed_retry: ((inputs?: Setup_Run_Failed_RetryInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Run_Failed_RetryInputs, {
    locale?: "en";
}, {}>;
