/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Page_TasksInputs */



/**
* | output |
* | --- |
* | "Tasks" |
*
* @param {Page_TasksInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const page_tasks = /** @type {((inputs?: Page_TasksInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Page_TasksInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Tasks")
});