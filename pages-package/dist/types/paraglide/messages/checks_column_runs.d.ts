export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Column_RunsInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Column_RunsInputs */
/**
* | output |
* | --- |
* | "Runs" |
*
* @param {Checks_Column_RunsInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_column_runs: ((inputs?: Checks_Column_RunsInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Column_RunsInputs, {
    locale?: "en";
}, {}>;
