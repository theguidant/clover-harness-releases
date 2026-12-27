export type LocalizedString = import('../runtime.js').LocalizedString;
export type Work_Column_In_ProgressInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Work_Column_In_ProgressInputs */
/**
* | output |
* | --- |
* | "In progress" |
*
* @param {Work_Column_In_ProgressInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const work_column_in_progress: ((inputs?: Work_Column_In_ProgressInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Work_Column_In_ProgressInputs, {
    locale?: "en";
}, {}>;
