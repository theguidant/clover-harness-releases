export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_Acceptance_CriteriaInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_Acceptance_CriteriaInputs */
/**
* | output |
* | --- |
* | "Acceptance criteria" |
*
* @param {Panel_Acceptance_CriteriaInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_acceptance_criteria: ((inputs?: Panel_Acceptance_CriteriaInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Acceptance_CriteriaInputs, {
    locale?: "en";
}, {}>;
