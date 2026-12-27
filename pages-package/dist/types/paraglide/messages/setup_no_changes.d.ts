export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_No_ChangesInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_No_ChangesInputs */
/**
* | output |
* | --- |
* | "No changes." |
*
* @param {Setup_No_ChangesInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_no_changes: ((inputs?: Setup_No_ChangesInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_No_ChangesInputs, {
    locale?: "en";
}, {}>;
