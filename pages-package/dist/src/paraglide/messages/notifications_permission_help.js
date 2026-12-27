/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Notifications_Permission_HelpInputs */



/**
* | output |
* | --- |
* | "If no notification appears, allow notifications for Script Editor in System Settings." |
*
* @param {Notifications_Permission_HelpInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const notifications_permission_help = /** @type {((inputs?: Notifications_Permission_HelpInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Notifications_Permission_HelpInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("If no notification appears, allow notifications for Script Editor in System Settings.")
});