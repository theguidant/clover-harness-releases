export type LocalizedString = import('../runtime.js').LocalizedString;
export type Checks_Not_LoggedInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Checks_Not_LoggedInputs */
/**
* | output |
* | --- |
* | "Not logged" |
*
* @param {Checks_Not_LoggedInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const checks_not_logged: ((inputs?: Checks_Not_LoggedInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Checks_Not_LoggedInputs, {
    locale?: "en";
}, {}>;
