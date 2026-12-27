export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_UndatedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_UndatedInputs */
/**
* | output |
* | --- |
* | "Undated" |
*
* @param {Work_UndatedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_undated: ((inputs?: Work_UndatedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_UndatedInputs, {
    locale?: "en";
}, {}>;
