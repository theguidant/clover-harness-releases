export type LocalizedString = import('../runtime.js').LocalizedString;
export type Words_Run_OverriddenInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Words_Run_OverriddenInputs */
/**
* | output |
* | --- |
* | "Overridden" |
*
* @param {Words_Run_OverriddenInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const words_run_overridden: ((inputs?: Words_Run_OverriddenInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Words_Run_OverriddenInputs, {
    locale?: "en";
}, {}>;
