export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_Column_DoneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_Column_DoneInputs */
/**
* | output |
* | --- |
* | "Done" |
*
* @param {Work_Column_DoneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_column_done: ((inputs?: Work_Column_DoneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Column_DoneInputs, {
    locale?: "en";
}, {}>;
