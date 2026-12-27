/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ dir: NonNullable<unknown> }} Server_Project_Not_ListedInputs */



/**
* | output |
* | --- |
* | "{dir} is not among the projects on this machine." |
*
* @param {Server_Project_Not_ListedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const server_project_not_listed = /** @type {((inputs: Server_Project_Not_ListedInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Server_Project_Not_ListedInputs, { locale?: "en" }, {}>} */ ((i, options = {}) => {
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ (`${i?.dir} is not among the projects on this machine.`)
});