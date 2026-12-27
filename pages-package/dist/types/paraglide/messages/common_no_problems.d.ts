export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_No_ProblemsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_No_ProblemsInputs */
/**
* | output |
* | --- |
* | "No problems" |
*
* @param {Common_No_ProblemsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_no_problems: ((inputs?: Common_No_ProblemsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_No_ProblemsInputs, {
    locale?: "en";
}, {}>;
