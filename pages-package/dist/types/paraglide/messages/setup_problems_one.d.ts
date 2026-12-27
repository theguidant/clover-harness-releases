export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_Problems_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_Problems_OneInputs */
/**
* | output |
* | --- |
* | "1 problem" |
*
* @param {Setup_Problems_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_problems_one: ((inputs?: Setup_Problems_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_Problems_OneInputs, {
    locale?: "en";
}, {}>;
