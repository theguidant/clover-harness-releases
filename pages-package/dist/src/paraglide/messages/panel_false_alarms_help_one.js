/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Panel_False_Alarms_Help_OneInputs */



/**
* | output |
* | --- |
* | "Each run the agent overrode counts, and each Corrections line that calls this check wrong. 1 overridden run is listed under Runs." |
*
* @param {Panel_False_Alarms_Help_OneInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const panel_false_alarms_help_one = /** @type {((inputs?: Panel_False_Alarms_Help_OneInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Panel_False_Alarms_Help_OneInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Each run the agent overrode counts, and each Corrections line that calls this check wrong. 1 overridden run is listed under Runs.")
});