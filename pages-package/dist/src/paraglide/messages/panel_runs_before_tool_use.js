/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Panel_Runs_Before_Tool_UseInputs */



/**
* | output |
* | --- |
* | "Runs before tool use are only logged when the check blocks something." |
*
* @param {Panel_Runs_Before_Tool_UseInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_runs_before_tool_use = /** @type {((inputs?: Panel_Runs_Before_Tool_UseInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Runs_Before_Tool_UseInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Runs before tool use are only logged when the check blocks something.")
});