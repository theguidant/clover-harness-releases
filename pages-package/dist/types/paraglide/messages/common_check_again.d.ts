export type LocalizedString = import('../runtime.js').LocalizedString;
export type Common_Check_AgainInputs = {};
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Common_Check_AgainInputs */
/**
* | output |
* | --- |
* | "Check again" |
*
* @param {Common_Check_AgainInputs} inputs
* @param {{ locale?: "en" }} options
* @returns {LocalizedString}
*/
export declare const common_check_again: ((inputs?: Common_Check_AgainInputs, options?: {
    locale?: "en";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Check_AgainInputs, {
    locale?: "en";
}, {}>;
