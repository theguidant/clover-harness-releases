export type LocalizedString = import('../runtime.js').LocalizedString;
export type Panel_PlanInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Panel_PlanInputs */
/**
* | output |
* | --- |
* | "Plan" |
*
* @param {Panel_PlanInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const panel_plan: ((inputs?: Panel_PlanInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_PlanInputs, {
    locale?: "en";
}, {}>;
