export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Change_DecliningInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Change_DecliningInputs */
/**
* | output |
* | --- |
* | "Declining…" |
*
* @param {Checks_Change_DecliningInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_change_declining: ((inputs?: Checks_Change_DecliningInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Change_DecliningInputs, {
    locale?: "en";
}, {}>;
