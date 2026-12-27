export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_Done_No_CommitsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_Done_No_CommitsInputs */
/**
* | output |
* | --- |
* | "No commits today." |
*
* @param {Now_Done_No_CommitsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_done_no_commits: ((inputs?: Now_Done_No_CommitsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_Done_No_CommitsInputs, {
    locale?: "en";
}, {}>;
