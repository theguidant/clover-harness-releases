/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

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
export const panel_acceptance_criteria = /** @type {((inputs?: Panel_Acceptance_CriteriaInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_Acceptance_CriteriaInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Acceptance criteria")
});