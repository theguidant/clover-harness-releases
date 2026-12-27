export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_Column_TodoInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_Column_TodoInputs */
/**
* | output |
* | --- |
* | "To do" |
*
* @param {Work_Column_TodoInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_column_todo: ((inputs?: Work_Column_TodoInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Column_TodoInputs, {
    locale?: "en";
}, {}>;
