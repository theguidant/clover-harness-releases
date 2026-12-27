export type LocalizedString = import('../runtime.js').LocalizedString;
export type Setup_UpdatingInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Setup_UpdatingInputs */
/**
* | output |
* | --- |
* | "Updating…" |
*
* @param {Setup_UpdatingInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const setup_updating: ((inputs?: Setup_UpdatingInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Setup_UpdatingInputs, {
    locale?: "en";
}, {}>;
