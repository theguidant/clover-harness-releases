export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Column_FindingsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Column_FindingsInputs */
/**
* | output |
* | --- |
* | "Findings" |
*
* @param {Checks_Column_FindingsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_column_findings: ((inputs?: Checks_Column_FindingsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Column_FindingsInputs, {
    locale?: "en";
}, {}>;
