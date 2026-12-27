export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Findings_OneInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Findings_OneInputs */
/**
* | output |
* | --- |
* | "1 finding" |
*
* @param {Checks_Findings_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_findings_one: ((inputs?: Checks_Findings_OneInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Findings_OneInputs, {
    locale?: "en";
}, {}>;
