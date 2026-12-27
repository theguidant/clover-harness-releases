export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_TitleInputs */
/**
* | output |
* | --- |
* | "Checks" |
*
* @param {Checks_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_title: ((inputs?: Checks_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_TitleInputs, {
    locale?: "en";
}, {}>;
