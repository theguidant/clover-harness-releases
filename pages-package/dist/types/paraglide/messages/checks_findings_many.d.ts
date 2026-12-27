export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Findings_ManyInputs = {
    count: NonNullable<unknown>;
};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{ count: NonNullable<unknown> }} Checks_Findings_ManyInputs */
/**
* | output |
* | --- |
* | "{count} findings" |
*
* @param {Checks_Findings_ManyInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_findings_many: ((inputs: Checks_Findings_ManyInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Findings_ManyInputs, {
    locale?: "en";
}, {}>;
