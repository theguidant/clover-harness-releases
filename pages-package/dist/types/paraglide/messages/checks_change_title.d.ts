export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_TitleInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_TitleInputs */
/**
* | output |
* | --- |
* | "Changes to the checks" |
*
* @param {Checks_Change_TitleInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_title: ((inputs?: Checks_Change_TitleInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_TitleInputs, {
    locale?: "en";
}, {}>;
