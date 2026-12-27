export type LocalizedString = import('../runtime.js').LocalizedString;
export type Now_RuleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Now_RuleInputs */
/**
* | output |
* | --- |
* | "Proposed rule" |
*
* @param {Now_RuleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const now_rule: ((inputs?: Now_RuleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Now_RuleInputs, {
    locale?: "en";
}, {}>;
