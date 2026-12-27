export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_ReportingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_ReportingInputs */
/**
* | output |
* | --- |
* | "Reporting…" |
*
* @param {Checks_ReportingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_reporting: ((inputs?: Checks_ReportingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_ReportingInputs, {
    locale?: "en";
}, {}>;
