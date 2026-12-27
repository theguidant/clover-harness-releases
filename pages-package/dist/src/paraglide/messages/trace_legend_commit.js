/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Trace_Legend_CommitInputs */



/**
* | output |
* | --- |
* | "Commit" |
*
* @param {Trace_Legend_CommitInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export const trace_legend_commit = /** @type {((inputs?: Trace_Legend_CommitInputs, options?: { locale?: "en" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Trace_Legend_CommitInputs, { locale?: "en" }, {}>} */ ((inputs = {}, options = {}) => {
	void inputs;
	experimentalStaticLocale ?? options.locale ?? getLocale()
	return /** @type {LocalizedString} */ ("Commit")
});