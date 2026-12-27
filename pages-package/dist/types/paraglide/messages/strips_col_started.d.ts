export type LocalizedString = import('../runtime.js').LocalizedString;
export type Strips_Col_StartedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Strips_Col_StartedInputs */
/**
* | output |
* | --- |
* | "Started" |
*
* @param {Strips_Col_StartedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const strips_col_started: ((inputs?: Strips_Col_StartedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Strips_Col_StartedInputs, {
    locale?: "en";
}, {}>;
