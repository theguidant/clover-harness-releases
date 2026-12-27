export type LocalizedString = import('../runtime.js').LocalizedString;
export type Strips_Col_EndedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Strips_Col_EndedInputs */
/**
* | output |
* | --- |
* | "Ended" |
*
* @param {Strips_Col_EndedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const strips_col_ended: ((inputs?: Strips_Col_EndedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Strips_Col_EndedInputs, {
    locale?: "en";
}, {}>;
